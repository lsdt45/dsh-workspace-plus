# B7 / B8 独立评审（只读）

**总体结论：有条件通过** —— 未发现 P0/P1；B8 的“固定标签”和“删除会话自动关标签”各有一个代码路径可复现的 P2 状态缺陷（F1/F2；未跑 GUI），建议发布前修复；其余为 P3。

> 范围校正：`git rev-parse 04dfb8e^` = `1453c8f`（B5），不是 `aeb643f`。`1453c8f` 本身是 B5：15 文件、1008 insertions（含 dist）。本报告按 **B7 = 04dfb8e^..04dfb8e**（8 文件）审查；B5 只核对了与 tabs/workspace-switch 相关的 delta（tabs.ts、tabs-strip.ts）及其与 B8 的交互。宿主契约证据来自安装包 `app.asar` 内源码（只读解包到临时目录），下文简写为 `host …`。

---

## F1 | P2 | 高 | src/client/tabs.ts:159-171、:284、:524-542；调用点 :196-205

**claim**：固定标签只挡住了 `closeTab`/中键/菜单关闭，没有挡住 `replaceTab`；任何“替换当前标签”的导航都会把固定标签替换掉，随后 `saveTabs` 剪掉它的固定状态。

**evidence**：
- `replaceTab(tabs, prev, next)` 在 `list.includes(next)` 时 `filter(id => id !== prev)`，否则 `copy[at] = next`；完全不看 `isTabPinned(prev)`（:159-171）。
- `reconcileTabs` 的普通分支和 workspace-switch 分支都走 `replaceTab`（:280、:284）；`tabsForClick` 的 Shift/“替换”手势也走它（:196-205）。
- `saveTabs` 在列表变化时执行 `pinnedList = pinnedList.filter(id => alive.has(id))`（:534-538）。
- 对当前源码的模拟（Node 直接 import `src/client/tabs.ts`）：
```
start [ 'p', 'x' ] true
reconcile -> [ 'b', 'x' ]        // previous = pinned p, current = b
after save -> [ 'b', 'x' ] pinned p = false
shift-click -> [ 'b', 'x' ] pinned p = false
workspace switch -> [ 'b', 'x' ] pinned p = false
```
可达入口：固定 A 后 Shift+点击会话 B（默认设置下 Shift 就是替换）；或设置里关掉“在新标签打开”后普通点击；或 fork A（共享菜单的 shipped fork 走 `uiWorkspace.openSession(child)`）；或 Workspace 切换（B5 的 `workspaceSwitch` 分支）。
- 注意 `isTabPinned` 是模块级状态，`replaceTab`/save 的剪枝发生在同一个 tick，没有恢复路径。

**suggested_fix**：`replaceTab` 在 `isTabPinned(prev)` 时改为 `return openTab(list, next)`（保留固定页并新开一个普通标签），不要覆盖；`reconcileTabs`/`tabsForClick` 不需要再各自判断。若产品上不允许“替换固定标签”，也可在 `tabsForClick` 里把替换手势降级为“新标签”。
**acceptance_test**：`saveTabs(['p','x']); setTabPinned('p', true)` 后分别断言：
1) `reconcileTabs(['p','x'], 'b', 'p', {})` 结果仍含 `'p'`；
2) `saveTabs(结果)` 后 `isTabPinned('p') === true`；
3) `tabsForClick(['p','x'], 'p', 'b', { shift: true })` 结果含 `'p'`；
4) 一个 `session-menu` 级测试：固定 tab 后执行 fork 的 `land/ openSession` 路径（或直接调用 `reconcileTabs`），固定状态仍在。

---

## F2 | P2 | 高 | src/client/tabs.ts:415-428、:202-204；src/client/browser/actions.ts:135-136；src/client/browser/tree-view.ts:219-224

**claim**：删除当前唯一的标签后 `activeTab` 不会被清空；下一次从侧栏点会话时 `tabsForClick` 用这个陈旧 id 兜底播种，已删除的会话被重新写回标签列表，成为持久化的死标签。

**evidence**：
- `forgetTab` 只返回 `{ tabs, next }`，不修改 `activeTab`（:415-428）；唯一调用方 `submitSessionDelete` 只取 `.tabs`，丢掉 `next`，也不调 `setActiveTab`（actions.ts:135）。
- `grep -rn 'setActiveTab(' src/client` 只有 3 个调用点（tabs-strip.ts:113、:835，tree-view.ts:228）加 1 处定义，参数都是会话 id，没有任何地方写 null。
- 删除后宿主 `clearArchivedCurrent()` 清空 mainView（host navigation.ts:508-518），strip 的 `useTabSync` 在 `!current` 时直接 return（tabs-strip.ts:105-106），所以 `activeTab` 一直停在已删 id。
- 下一次侧栏点击：`activeNow = tabsActive() || currentSessionId`（tree-view.ts:219），此时 `tabsActive()` 仍是已删 A；`tabsForClick([], 'A', 'B')` 命中“空列表播种”分支 `list.length === 0 && active ? [active] : list`（tabs.ts:202-204）。
- 模拟：
```
saveTabs(['A']); setActiveTab('A'); saveTabs(forgetTab('A').tabs)
store [] active A
tabsForClick([], 'A', 'B') -> [ 'A', 'B' ]
```
- 删除路由先 `archiveSession` 做 UI 过渡，再 `removeWorkspaceAccounting` **把 id 从 archivedSessionIds 移除**（src/index.ts:268-304），所以事后 `reconcileTabs` 的 `isArchived` 过滤也清不掉这个死标签；它会写进 `dsh.betterWorkspace.tabs.v1`，刷新后仍在。点击它走 `uiWorkspace.openSession(A)` → `replaceMain` → `sessions.retain`（host navigation.ts:293-295、:549）；对已不存在的会话，`retain` 的具体失败形态（抛错/空页）我没有实机验证，但无论哪种都不是可用页面。

**suggested_fix**：`forgetTab` 在 `activeTab === id` 时置 null（宿主删除会清空 mainView，此时不存在“活动标签”；不要把 `next` 设成 active，否则会高亮一个不在屏幕上的会话），并同步清 `syncedSession`；`submitSessionDelete` 可用返回值校验。更稳的是让 `tabsForClick` 只播种“调用方确认仍存活”的 id（tree-view 已有 `list.byId`，可传入 `isKnown`）。
**acceptance_test**：`saveTabs(['A']); setActiveTab('A'); saveTabs(forgetTab('A').tabs)` 后断言 `tabsActive() === null`；再断言 `tabsForClick(tabsSnapshot(), tabsActive(), 'B')` 等于 `['B']`，且 `saveTabs` 后 `tabsSnapshot()` 不含已删 id。再加一个 `submitSessionDelete` 级别测试（stub `deleteSession` 成功）断言删除后 store 与 active 都不含被删 id。

---

## F3 | P3 | 高 | src/client/tabs.ts:373-384；src/client/tabs-strip.ts:708、:838-847；src/client/session-menu.ts:143-153

**claim**：关闭“最后一个标签”是可见的无操作：存储变成空列表，但 strip 又从 `sessionId`（页面上仍是该会话）伪造出同一个 chip，页面也没走；菜单里的“关闭标签页”对唯一标签仍可点击。

**evidence**：
- `closeTab(['A'],'A','A')` 返回 `{ tabs: [], next: null }`；`closeOne` 只有 `result.next` 非空才 `switchTo`（tabs-strip.ts:844-846），所以不导航。
- strip 渲染：`const tabs = stored.length ? stored : (sessionId ? [sessionId] : [])`（tabs-strip.ts:708），`sessionId` 优先取 `liveCurrent`（:704），页面仍在 A，于是 chip 立刻回来。
- 菜单关闭项的 disabled 只有 `pinned`（session-menu.ts:147），没有“仅剩一个标签”条件。
- 模拟：`closeTab(['only'],'only','only')` → `{ tabs: [], next: null }`，store 为 `[]`，`tabsActive()` 仍是 `'only'`。

**suggested_fix**：二选一并在两处入口一致：a) 唯一标签时禁用删除/关闭（菜单 disabled、chip 不画 ×）；b) 允许关闭，但关闭后清 active 并让 fallback 只在“首次同步前”生效（用 `syncedSession`/一个 initialized 标记区分“空存储”与“刚关完”），页面上无 chip 只剩 +。不要保留“存储为空但 UI 永远补一个 chip”的中间态。
**acceptance_test**：纯函数层断言 `tabs:close` 在 `open.length === 1` 时 `disabled === true`（若选 a）；或组件层（复用 tests/tabs.overflow.test.ts 的 hook runtime）断言关闭唯一标签后 `TabsStrip` 不再渲染 `bw-tab`、只渲染 `bw-tabs-new`（若选 b）。

---

## F4 | P3 | 中 | src/client/tabs.ts:262-285（尤其 :274-275、:283-284）

**claim**：`reconcileTabs` 只对 `kept` 过滤 `isArchived`，没有检查 `current` 本身；当同步恰好看到“current 已归档/已删、但 mainView retention 还在它身上”时，它会把 current 重新加回标签列表。

**evidence**：
- `const kept = normalizeTabs(tabs).filter((id) => !isArchived(id)); if (kept.includes(current)) return kept`（:274-275）——判断 current 是否在 kept 里，却没判断 `isArchived(current)`；后面 `replaceTab(kept, previous, current)` 在 `previous === current` 或 `at < 0` 时会 `openTab`/返回 `[next]`。
- 模拟：
```
reconcileTabs(['b'], 'a', 'a', { isArchived: id => id === 'a' }) -> [ 'b', 'a' ]
reconcileTabs([], 'a', 'a', { isArchived: id => id === 'a' })      -> [ 'a' ]
```
- 可达性说明（**推断，未在运行中插桩**）：宿主的 `clearArchivedCurrent` 正常会先释放 mainView（navigation.ts:508-518），所以常规归档路径多半被挡住；但删除路由的 archive 过渡与 strip 的 `useTabSync` 订阅顺序没有在本插件里强制，理论上存在 effect 先看到 archived 标志、retention 仍在的窗口。这与 B8“删除自动关标签”直接相关，值得把纯函数补严。

**suggested_fix**：在 `kept` 之后加 `if (isArchived(current)) return kept`（并保证 blank/workspaceSwitch 分支也不会 `openTab(current)`）。
**acceptance_test**：`assert.deepEqual(reconcileTabs(['b'], 'a', 'a', { isArchived: id => id === 'a' }), ['b'])` 与空列表版本 `[]`；再加一个“current archived + blank”用例。

---

## F5 | P3 | 中 | src/client/index.ts:671；src/client/browser/layout.ts:100-116

**claim**：B7 把 AnimatedRows 的 `ready` 接成了 **workspace** store 的 phase，而宿主自己接的是 **session list** 的 `list.phase`；两者语义不同，注释“会话列表仍在 settling 时不做动画”与实现不一致。

**evidence**：
- 插件：`const phase = useWorkspaces(s => s.phase)`（index.ts:196），传给 layout 的是 `ready: phase === 'ready'`（index.ts:671）。
- 宿主：`ready={list.phase === 'ready' && workspaceReady && !nativeDragActive}`（host rows/WorkspaceBrowser.tsx:665），其 `list` 是 `useSessions(s => s)`（:821、:933）；session list 确实有 `phase`。
- 影响：session 列表还在 hydration 时 `ready` 可能已为 true；若用户此前点过列表（`armed=true`），首屏行/刷新删行会走 FLIP/淡入，宿主刻意避免的正是这个。当前宿主下 workspace 与 session 通常同时 ready，所以影响以视觉抖动为主。

**suggested_fix**：改为 `ready: phase === 'ready' && (!list || list.phase === 'ready')`（可选再加 `&& drag === null` 对齐宿主的拖拽期抑制）。`list` 已在 render 作用域内。
**acceptance_test**：在 tests/browser.render.test.ts 的 `ui.AnimatedRows` stub 中记录 `ready`；分别渲染 `workspaces.phase='ready'` + sessions.phase='pending'` 和两者都 ready，断言前者 false、后者 true。

---

## F6 | P3 | 中 | src/client/rows.ts:456-487（注释 :472-474）；host rows/Rows.tsx:750-760

**claim**：座位（`hasSeats`）生效时，行上不会出现 B7 的通用 ⋯，因为宿主自己的 More 是 `contextMenu.button` **factory slot**，不是插件渲染的 `sidebar.workspaces.session.row.action` list；注释“shipped row draws its own More inside the action seat”与宿主实现不符。

**evidence**：
- 插件：`if (hasSeats) return actionSlot === null ? null : … slot('sidebar.workspaces.session.row.action')`（rows.ts:467-470），`menuButton` 只在 `!hasSeats` 分支构造（:472-503）。
- 宿主：行内先 `renderFactorySlot('contextMenu.button', { target: { kind: 'session', value: { sessionId, displayTitle } }, label, className })`（More 的 ⋯），再接 `<span className={css.rowQuickActions}>{renderSlot('sidebar.workspaces.session.row.action', { sessionId, displayTitle })}</span>`（host rows/Rows.tsx:750-760）；两者是不同的槽位。
- 插件从未请求 `renderFactorySlot`：`BetterBrowserProps` 只有 `renderSlot`（index.ts:133），`browserInjected` 也没有 factory（:859-922）。
- 当前宿主上插件会先尝试声明 seats，clash 后回退为无 seats（index.ts:1013-1042），所以现状下 ⋯ 正常；一旦宿主接受声明（代码明确保留这条路径），⋯ 就消失。

**suggested_fix**：在 `hasSeats` 分支也渲染同一个 `menuButton`（或拿到 `contextMenu.button` 的 factory 槽再决定是否重复），并修正注释。
**acceptance_test**：在 render 测试里传 `renderSlot` stub（对 action/leading/trailing 都返回节点），断言每个会话行仍有 `bw-menu-btn`，且 actionSlot 内容也在。

---

## F7 | P3 | 高 | tests/tabs.test.ts:214-267；tests/session-menu.test.ts:124-140；tests/browser.render.test.ts:224-244；tests/tabs.overflow.test.ts

**claim**：新增测试覆盖了纯函数 happy path，但没有覆盖 B8 的关键行为（持久化、固定标签在导航中存活、菜单 run 的实际副作用），B7 的 AnimatedRows 断言也只校验数量不校验身份。

**evidence**：
- `tests/tabs.test.ts` 的 4 个 pin 测试只覆盖 `openTab` 淘汰、`closeOtherTabs`/`closeHistoryTabs` 的返回值、`forgetTab` 的 pin 清理；没有 `replaceTab`/`tabsForClick`+pin、没有 localStorage 往返（Node 无 localStorage，代码路径未被执行）。
- `tests/session-menu.test.ts:124-140` 只断言子菜单 id、`tabs:close` 的 disabled 和 label；没有执行 `run`，因此“关闭其他后落在哪个会话”“关闭历史保留 active”“删除后 active 清空”都没有断言。
- `tests/browser.render.test.ts:224-244` 断言 `data-row-keys` 的数量等于行数，但不比较 `rowKeys` 与 `data-row-key` 的集合；stub 不记录 `ready`/`resetKey`；没有“无 AnimatedRows 导出”的回退用例；没有 seats 用例。
- `tests/tabs.overflow.test.ts` 已有 `TabsOverflowMenu` 的 hook 运行时，但 B8 新增的“固定行隐藏关闭按钮”没有用例。

**suggested_fix**：按 F1-F6 的 acceptance_test 补用例；至少加：pin 存/取往返（stub `globalThis.localStorage` 后重新 import）、pin + replace 导航、`closeOthers`/`closeHistory` 的 run 断言、`rowKeys` 集合相等、overflow 菜单固定行的关闭按钮缺失断言。
**acceptance_test**：上述用例在修复前对 F1/F2 必须失败（可作为回归门槛），修复后全绿；`node --test tests/tabs.test.ts tests/session-menu.test.ts tests/browser.render.test.ts tests/tabs.overflow.test.ts` 通过。

---

## F8 | P3 | 高 | README.md:22、:106；README_EN.md:22、:104

**claim**：B8 把上限从 12 改成 50，但两份 README 仍写“最多 12 个 / at most 12 tabs”，且没有记录固定/关闭其他/关闭历史/中键关闭。

**evidence**：`grep -n '12 个\|at most 12' README.md README_EN.md` 命中上述四行；源码为 `MAX_TABS = 50`（tabs.ts:12）。
**suggested_fix**：把上限改为 50，补一段标签固定与关闭动作说明；若“超出时淘汰最旧”已变为“优先淘汰最旧未固定”，同步改写。
**acceptance_test**：`grep -n '12' README.md README_EN.md` 不再命中标签上限语境；文档与 `MAX_TABS` 一致。

---

## F9 | P3 | 中 | src/client/tabs.ts:140-149、:373-384、:393-407；tests/session-menu.test.ts:107

**claim**：`openTab`/`closeTab`/`closeOtherTabs`/`closeHistoryTabs` 接收 `tabs` 参数，却从模块级 `pinnedList` 读固定状态，函数不再纯；这既让测试依赖全局清理，也会让“传入非当前列表”的调用产生与参数不符的结果。

**evidence**：`trimToCap` 在循环里 `isTabPinned(list[at])`（:144）；`closeTab` 的 guard（:379）与两个 close-*（:395、:406）同样读全局。`tests/tabs.test.ts` 每个 pin 用例必须 `setTabPinned(..., false)` 收尾；`tests/session-menu.test.ts:107` 精确断言 action id 列表不含 `tabs`，只是因为该文件此刻全局 tab 列表为空——若测试顺序变化或前面有用例留下打开的 tab，这条断言会失败（这不是 B8 引入的行为错误，但是新增全局状态带来的耦合）。
**suggested_fix**：把固定集合作为显式参数/predicate 传入（或提供 `__resetTabsForTest()` 并在 `beforeEach` 调用）；`session-menu` 测试显式 `saveTabs([])` 起步。
**acceptance_test**：在 :78 测试开头显式 `saveTabs([])`，并在它前面插一个 pin/tab 用例，:107 仍通过；`closeOtherTabs(['a','b'],'a')` 在 `'b'` 全局被 pin 时结果符合传入列表语义（或明确文档化为“全局 pin 语义”）。

---

## 已核验（事实）

- **范围**：`git log --graph` 确认 04dfb8e 的父提交是 1453c8f；B7 提交 8 文件，B8 工作区 11 文件（不含 dist）；`git status` 无其它未跟踪源码。
- **tabs 状态**：`MAX_TABS=50`、`normalizeTabs` 去重/截断、`trimToCap` 优先淘汰未固定、`closeTab` 对固定标签返回原列表、`closeOtherTabs`/`closeHistoryTabs` 保留固定、`forgetTab` 忽略固定并清 pin、`saveTabs` 变表时落盘+剪 pin；以上均以源码 + Node 模拟核对（模拟不写仓库）。
- **导航**：`closeOne`/`tabActions` 只在 `next` 来自“关闭后的列表”时导航，未发现“导航到已关闭标签”的直接路径；发现的是 F2（陈旧 active 回填）与 F3（最后标签无操作）。
- **中键**：`onAuxClick` 只在 `button === 1` 调 `closeOne`，`closeOne` 在 `isTabPinned` 时直接 return；chip 的 `draggable` 由 `useTabReorder` 的 `onDragStart` 驱动（无 mousedown 劫持），未发现与 `onClick` 的互斥问题；溢出菜单的固定行不渲染 ×。
- **删除入口**：共享会话菜单、私有右键面板、删除对话框三条入口最终都到 `submitSessionDelete`（actions.ts:127）；宿主 shipped session 菜单无 delete（host context-menus.tsx:39-68）；`forgetTab` 已接在成功删除之后。
- **宿主契约**：`ctx.contextMenus` 的 `MenuAction.children` 合法（host context-menu/types.ts:78-84），渲染器把 `children` 映射为 `submenu`（View.tsx:29），父项 `select` 被忽略（registry.ts:148）；插件新增的 `bw-menu.pin/tabs/close` 键都在 `SESSION_MENU_ICONS` 且图标名可解析（`IconCloseOutlineRegular` 等存在）。未发现菜单契约违反。
- **AnimatedRows**：安装包导出 `AnimatedRows`（bundle `AnimatedRows:pH`），props 为 `className/role/label/rowKeys/ready/resetKey/children`，`label` 落到 `aria-label`、`role` 落到 DOM；无该导出时插件回退普通 div；`data-row-key` 由 tracker 的 `querySelectorAll` 读取。接入本身安全（问题见 F5/F6/F7）。
- **i18n**：zh/en 各 212 键、集合完全一致；B7/B8 新增键（`menu.more`、`tabs.pin/unpin/closeOthers/closeHistory/manage`）两侧齐全；字面量 `t('…')` 未发现缺键。
- **工程检查**：`npx tsc --noEmit` 退出 0；`node --test` 254/254 通过；`npm run check` 输出 `dist/ matches src/**`。
- **删除后的页面**：宿主 `UiWorkspaceService.archiveSession` 在 session 被清时 `clearMain`（host navigation.ts:382-385），`clearArchivedCurrent` 也会清当前归档项（:508-518），因此“删除当前会话 → 页面清空到 New Session”这一宿主行为成立；本报告的 F2 是清空之后标签侧的回填，不是页面没清。

## 未覆盖的假设（明确不确定）

- **未跑真实浏览器**：中键 `auxclick` 的实际触发、chip 拖拽与 onClick 的交互、AnimatedRows 的 FLIP/退场克隆视觉（overlay 定位依赖 `.bw-root` 为定位祖先）、50 个 chip 的溢出布局，均未在运行中的 GUI 验证；结论来自源码与宿主契约。
- **持久化未执行**：Node 测试没有 localStorage，`loadTabs/loadPinned/persistPinned` 的真实往返与配额异常未跑；F2 的“刷新后死标签仍在”是按写入路径推断。
- **F4 的触发顺序未插桩**：宿主的 `clearArchivedCurrent` 与 strip `useTabSync` 的订阅顺序没有在运行时观测；F4 只证明了纯函数会回填 archived current，实际删除路径是否踩中取决于这个顺序。
- **宿主版本**：只核对了当前安装包（0.2.x）；`engines.dsh >=0.2.0-rc.1` 覆盖的其它小版本、以及 `ui.AnimatedRows` 缺失时的回退没有实机验证。
- **B5 其余改动**：`1453c8f` 的 picker/flow/README 等约 1000 行不在 B7 声称范围内，除 tabs/workspace-switch delta 外未逐行审查。

---

P0=0 P1=0 P2=2 P3=7
