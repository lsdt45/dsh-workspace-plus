/* GENERATED FILE — do not edit.
 * Source: src/client/**  ·  Rebuild: npm run build  ·  Verify: npm run check
 * The DSH client module table takes exactly one bundle per package
 * (exports["./client"]), so the split sources are bundled here. */
"use strict";
(() => {
  // src/client/platform.ts
  var NS = "betterWorkspace";
  var React = null;
  var E = null;
  var ui = null;
  var storeKit = null;
  function installPlatform(hostRequire) {
    React = hostRequire("react");
    E = React.createElement;
    ui = hostRequire("@deepseek-ai/dsh-client-ui-primitives");
    storeKit = hostRequire("@deepseek-ai/dsh-client-store");
  }

  // src/client/i18n/zh.ts
  var zh = {
    "title": "\u5DE5\u4F5C\u533A",
    "search.placeholder": "\u641C\u7D22 \u804A\u5929",
    "search.label": "\u641C\u7D22\u4F1A\u8BDD",
    "search.results": "\u641C\u7D22\u7ED3\u679C",
    "search.section.chats": "\u804A\u5929",
    "search.empty": "\u6CA1\u6709\u5339\u914D\u7684\u4F1A\u8BDD",
    "search.emptyRecent": "\u6682\u65E0\u6700\u8FD1\u4F1A\u8BDD",
    "search.pending": "\u6B63\u5728\u641C\u7D22\u4F1A\u8BDD\u5386\u53F2\u2026",
    "search.hasMore": "\u4EC5\u663E\u793A\u524D {n} \u6761\u7ED3\u679C\uFF0C\u8BF7\u7F29\u5C0F\u641C\u7D22\u8303\u56F4\u3002",
    "search.scope": "\u5185\u5BB9",
    "search.scope.title": "\u540C\u65F6\u641C\u7D22\u4F1A\u8BDD\u5185\u5BB9",
    "search.scope.unavailable": "\u5BBF\u4E3B\u672A\u542F\u7528\u5185\u5BB9\u7D22\u5F15",
    "search.scope.offlineHint": "\u5185\u5BB9\u7D22\u5F15\u4E0D\u53EF\u7528\uFF1A\u641C\u7D22\u9762\u677F\u6682\u65F6\u53EA\u80FD\u5339\u914D\u4F1A\u8BDD\u6807\u9898\u3002",
    "search.failed": "\u5185\u5BB9\u68C0\u7D22\u5931\u8D25\uFF1A{reason}",
    "search.indexing": "\u6B63\u5728\u5EFA\u7ACB\u5185\u5BB9\u7D22\u5F15\uFF08\u9996\u6B21\u8F83\u6162\uFF09\u2026",
    "add": "\u6DFB\u52A0\u5DE5\u4F5C\u533A",
    "browse.title": "\u9009\u62E9\u5DE5\u4F5C\u533A\u76EE\u5F55",
    "browse.home": "\u4E3B\u76EE\u5F55",
    "browse.loading": "\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6\u5939\u2026",
    "browse.empty": "\u6CA1\u6709\u5B50\u6587\u4EF6\u5939",
    "browse.truncated": "\u6587\u4EF6\u5939\u8FC7\u591A\uFF0C\u4EC5\u663E\u793A\u5F00\u5934\u90E8\u5206\u3002",
    "browse.retry": "\u91CD\u8BD5",
    "browse.newFolder": "\u65B0\u5EFA\u6587\u4EF6\u5939",
    "browse.folderName": "\u6587\u4EF6\u5939\u540D\u79F0",
    "browse.folderEmpty": "\u6587\u4EF6\u5939\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A",
    "browse.create": "\u521B\u5EFA",
    "browse.creating": "\u521B\u5EFA\u4E2D\u2026",
    "browse.showHidden": "\u663E\u793A\u9690\u85CF\u6587\u4EF6\u5939",
    "browse.pickHint": "\u8FDB\u5165\u5B50\u6587\u4EF6\u5939\uFF0C\u6216\u9009\u62E9\u5F53\u524D\u6587\u4EF6\u5939",
    "browse.open": "\u9009\u62E9\u6B64\u6587\u4EF6\u5939",
    "rail.search": "\u641C\u7D22",
    "rail.add": "\u6DFB\u52A0\u5DE5\u4F5C\u533A",
    "empty": "\u6682\u65E0\u5DE5\u4F5C\u533A",
    "empty.archived": "\u6682\u65E0\u5DF2\u5F52\u6863\u4F1A\u8BDD",
    "empty.sessions": "\u6682\u65E0\u7B26\u5408\u7B5B\u9009\u6761\u4EF6\u7684\u4F1A\u8BDD",
    "empty.showAll": "\u67E5\u770B\u5168\u90E8\u5BF9\u8BDD",
    "session.new": "\u65B0\u4F1A\u8BDD",
    "group.ungrouped": "\u672A\u5206\u7EC4",
    "sessions.expand": "\u5C55\u5F00 {n} \u4E2A\u4F1A\u8BDD",
    "sessions.collapse": "\u6536\u8D77",
    "time.now": "\u521A\u521A",
    "time.minutes": "{n} \u5206\u949F",
    "time.hours": "{n} \u5C0F\u65F6",
    "time.days": "{n} \u5929",
    "time.months": "{n} \u4E2A\u6708",
    "time.years": "{n} \u5E74",
    "time.ago": "{t}\u524D",
    "status.idle": "\u7A7A\u95F2",
    "status.running": "\u751F\u6210\u4E2D",
    "status.completed": "\u5DF2\u5B8C\u6210",
    "status.approval": "\u7B49\u5F85\u6279\u51C6",
    "status.planReview": "\u7B49\u5F85\u8BA1\u5212\u786E\u8BA4",
    "status.question": "\u7B49\u5F85\u56DE\u7B54",
    "status.subagents": "{n} \u4E2A\u5B50\u4EFB\u52A1\u8FD0\u884C\u4E2D",
    "status.failed": "\u5931\u8D25\u5F85\u5904\u7406",
    "state.short.warning": "\u7B49\u5F85",
    "state.short.ongoing": "\u8FD0\u884C",
    "state.short.failed": "\u5931\u8D25",
    "state.short.done": "\u5B8C\u6210",
    "filter.label": "\u6309\u72B6\u6001\u7B5B\u9009\u4F1A\u8BDD",
    "filter.all": "\u5168\u90E8",
    "pending.header": "\u5F85\u5904\u7406",
    "pending.toggle": "\u5C55\u5F00\u6216\u6536\u8D77\u5F85\u5904\u7406\u4F1A\u8BDD",
    "pending.hide": "\u4E0D\u518D\u663E\u793A\u5F85\u5904\u7406\u6982\u89C8",
    "pending.archivedBadge": "\u542B\u5DF2\u5F52\u6863",
    "schedule.active": "\u6709\u6D3B\u52A8\u5B9A\u65F6\u4EFB\u52A1",
    "menu.rename": "\u91CD\u547D\u540D",
    "menu.renameSession": "\u91CD\u547D\u540D\u4F1A\u8BDD",
    "menu.archiveSession": "\u5F52\u6863\u4F1A\u8BDD",
    "menu.deleteSession": "\u5220\u9664\u4F1A\u8BDD",
    "menu.openDirectory": "\u5728\u8D44\u6E90\u7BA1\u7406\u5668\u4E2D\u6253\u5F00",
    "menu.copyDirectory": "\u590D\u5236\u5DE5\u4F5C\u76EE\u5F55",
    "menu.copySessionId": "\u590D\u5236\u4F1A\u8BDD ID",
    "menu.refresh": "\u5237\u65B0",
    "menu.more": "\u66F4\u591A\u64CD\u4F5C",
    "menu.deleteUnavailable": "\u5220\u9664\u4F1A\u8BDD\u670D\u52A1\u4E0D\u53EF\u7528",
    "session.delete.title": "\u6C38\u4E45\u5220\u9664\u4F1A\u8BDD\uFF1F",
    "session.delete.body": "\u786E\u5B9A\u5220\u9664\u300C{name}\u300D\uFF1F\u4F1A\u8BDD\u8BB0\u5F55\u4E0E\u9644\u4EF6\u5C06\u6C38\u4E45\u5220\u9664\uFF0C\u8FD0\u884C\u4E2D\u7684\u4EFB\u52A1\u4E5F\u4F1A\u505C\u6B62\u3002\u6B64\u64CD\u4F5C\u65E0\u6CD5\u6062\u590D\u3002",
    "session.delete.confirm": "\u786E\u5B9A\u5220\u9664",
    "session.delete.busy": "\u6B63\u5728\u5220\u9664\u2026",
    "session.delete.done": "\u4F1A\u8BDD\u5DF2\u5220\u9664",
    "session.delete.cleanupWarning": "\u4F1A\u8BDD\u6587\u4EF6\u5DF2\u5220\u9664\uFF0C\u4F46\u5217\u8868\u540C\u6B65\u672A\u5B8C\u6210\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u3002",
    "session.delete.failed": "\u5220\u9664\u4F1A\u8BDD\u5931\u8D25\uFF1A{reason}",
    "copy.directory.done": "\u5DF2\u590D\u5236\u5DE5\u4F5C\u76EE\u5F55",
    "copy.sessionId.done": "\u5DF2\u590D\u5236\u4F1A\u8BDD ID",
    "copy.failed": "\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u526A\u8D34\u677F\u6743\u9650",
    "menu.delete": "\u5220\u9664",
    "menu.fork": "\u521B\u5EFA\u4F1A\u8BDD\u5206\u652F",
    "menu.archive": "\u5F52\u6863",
    "menu.unarchive": "\u53D6\u6D88\u5F52\u6863",
    "session.archived": "\u5DF2\u5F52\u6863",
    "session.archivedHint": "\u8BF7\u5148\u53D6\u6D88\u5F52\u6863\uFF0C\u518D\u6253\u5F00\u6B64\u4F1A\u8BDD\u3002",
    "menu.openTab": "\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00",
    "tabs.label": "\u4F1A\u8BDD\u6807\u7B7E\u9875",
    "tabs.close": "\u5173\u95ED\u6807\u7B7E\u9875",
    "tabs.ongoing": "\u8FD0\u884C\u4E2D",
    "tabs.done": "\u5DF2\u5B8C\u6210\u672A\u8BFB",
    "tabs.warning": "\u7B49\u5F85\u4F60\u5904\u7406",
    "tabs.menu": "\u5168\u90E8\u6807\u7B7E\u9875",
    "tabs.menuCount": "\u5171 {n} \u4E2A\u6807\u7B7E\u9875",
    "tabs.menuHint": "\u70B9\u51FB\u5207\u6362\uFF0C\u53F3\u952E\u6253\u5F00\u4F1A\u8BDD\u83DC\u5355",
    "tabs.pin": "\u56FA\u5B9A\u6807\u7B7E\u9875",
    "tabs.unpin": "\u53D6\u6D88\u56FA\u5B9A",
    "tabs.closeOthers": "\u5173\u95ED\u5176\u4ED6\u6807\u7B7E\u9875",
    "tabs.closeHistory": "\u5173\u95ED\u5386\u53F2\u6807\u7B7E\u9875",
    "tabs.manage": "\u6807\u7B7E\u9875",
    "menu.newSubfolder": "\u65B0\u589E\u5B50\u5206\u7EC4",
    "menu.newSubWorkspace": "\u65B0\u589E\u5B50\u5DE5\u4F5C\u533A",
    "menu.renameFolder": "\u91CD\u547D\u540D\u5206\u7EC4",
    "menu.removeFolder": "\u5220\u9664\u5206\u7EC4",
    "menu.renameSgroup": "\u91CD\u547D\u540D\u4F1A\u8BDD\u5206\u7EC4",
    "menu.pin": "\u7F6E\u9876",
    "menu.unpin": "\u53D6\u6D88\u7F6E\u9876",
    "view.label": "\u89C6\u56FE\u914D\u7F6E",
    "view.grouping": "\u5206\u7EC4\u65B9\u5F0F",
    "view.workspaces": "\u6309\u5DE5\u4F5C\u533A",
    "view.projects": "\u6309\u5DE5\u4F5C\u533A\u6811",
    "view.flat": "\u5355\u5217\u8868",
    "view.time": "\u6309\u65F6\u95F4",
    "view.sort": "\u6392\u5E8F\u65B9\u5F0F",
    "view.sort.manual": "\u624B\u52A8\u6392\u5E8F",
    "view.sort.latest": "\u6700\u8FD1\u66F4\u65B0",
    "view.filter": "\u7B5B\u9009\u4F1A\u8BDD",
    "view.filter.hide": "\u9690\u85CF\u5DF2\u5F52\u6863",
    "view.filter.show": "\u5168\u90E8\u5BF9\u8BDD\uFF08\u663E\u793A\u5DF2\u5F52\u6863\uFF09",
    "view.filter.only": "\u4EC5\u663E\u793A\u5DF2\u5F52\u6863",
    "view.pending": "\u5F85\u5904\u7406\u6982\u89C8",
    "view.pendingArchived": "\u5F85\u5904\u7406\u542B\u5DF2\u5F52\u6863\u4F1A\u8BDD",
    "view.time.direction": "\u65F6\u95F4\u65B9\u5411",
    "view.time.hint": "\u65F6\u95F4\u89C6\u56FE\u6309\u66F4\u65B0\u65F6\u95F4\u5206\u6876\uFF0C\u4E0D\u80FD\u624B\u52A8\u91CD\u6392\u3002",
    "view.flat.hint": "\u5355\u5217\u8868\u7684\u624B\u52A8\u987A\u5E8F\u6CBF\u7528\u5DE5\u4F5C\u533A\u53CA\u5176\u4F1A\u8BDD\u987A\u5E8F\uFF1B\u8BF7\u5728\u5DE5\u4F5C\u533A\u89C6\u56FE\u4E2D\u62D6\u62FD\u8C03\u6574\u3002",
    "view.time.latest": "\u6700\u65B0\u5728\u524D",
    "view.time.oldest": "\u6700\u65E7\u5728\u524D",
    "view.hint": "\u5206\u7EC4\u3001\u6392\u5E8F\u4E0E\u5F52\u6863\u7B5B\u9009\u72EC\u7ACB\u4FDD\u5B58\u3002\u6700\u8FD1\u66F4\u65B0\u53EA\u6539\u53D8\u663E\u793A\u987A\u5E8F\uFF0C\u5207\u56DE\u624B\u52A8\u6392\u5E8F\u6062\u590D\u539F\u987A\u5E8F\uFF1B\u81EA\u52A8\u6392\u5E8F\u671F\u95F4\u5173\u95ED\u62D6\u62FD\u91CD\u6392\u3002",
    "bucket.today": "\u4ECA\u5929",
    "bucket.yesterday": "\u6628\u5929",
    "bucket.week": "\u8FD1 7 \u5929",
    "bucket.month": "\u8FD1 30 \u5929",
    "bucket.earlier": "\u66F4\u65E9",
    "pinned.header": "\u5DF2\u7F6E\u9876",
    "settings.title": "\u66F4\u597D\u7684\u5DE5\u4F5C\u533A",
    "settings.desc": "\u5DE5\u4F5C\u533A\u6811\u7684\u5916\u89C2\u4E0E\u6298\u53E0\u504F\u597D",
    "settings.expand": "\u5C55\u5F00",
    "settings.collapse": "\u6536\u8D77",
    "settings.showTabs": "\u5C55\u793A\u4F1A\u8BDD\u6807\u7B7E\u9875",
    "settings.minTabWidth": "\u6807\u7B7E\u9875\u6700\u5C0F\u5BBD\u5EA6",
    "settings.maxTabWidth": "\u6807\u7B7E\u9875\u6700\u5927\u5BBD\u5EA6",
    "settings.showTabs.hint": "\u5728\u5BF9\u8BDD\u9876\u680F\u663E\u793A\u4F1A\u8BDD\u6807\u7B7E\u9875;\u5173\u95ED\u540E\u9690\u85CF\u6807\u7B7E\u6761,\u9876\u680F\u8FD8\u539F\u4E3A\u5BBF\u4E3B\u539F\u751F\u5E03\u5C40(\u4F1A\u8BDD\u6807\u9898\u4E0E\u64CD\u4F5C\u533A\u56DE\u5230\u539F\u4F4D\u7F6E)\u3002",
    "settings.newTabOnClick": "\u70B9\u51FB\u4F1A\u8BDD\u5373\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00",
    "settings.newTabOnClick.hint": "\u9ED8\u8BA4\u5F00\u542F:\u70B9\u51FB\u5DE6\u4FA7\u4F1A\u8BDD\u603B\u662F\u65B0\u5F00\u4E00\u4E2A\u6807\u7B7E\u9875,\u4E0D\u4F1A\u9876\u6389\u6B63\u5728\u770B\u7684\u9875\u9762;\u5173\u95ED\u540E\u6062\u590D\u300C\u66FF\u6362\u5F53\u524D\u6807\u7B7E\u300D\u7684\u65E7\u884C\u4E3A\u3002\u4E24\u79CD\u65B9\u5F0F\u4E0B Shift + \u70B9\u51FB\u90FD\u53CD\u8F6C\u624B\u52BF\u2014\u2014\u5F00\u7740\u65F6 Shift+\u70B9\u51FB\u66FF\u6362\u5F53\u524D\u6807\u7B7E,\u5173\u6389\u65F6 Shift+\u70B9\u51FB\u65B0\u5F00\u6807\u7B7E\u3002",
    "settings.enhancedSearch": "\u542F\u7528\u589E\u5F3A\u641C\u7D22\u9762\u677F",
    "settings.enhancedSearch.hint": "\u9ED8\u8BA4\u5F00\u542F\uFF1A\u63A5\u7BA1\u4FA7\u680F\u641C\u7D22\u6309\u94AE\u4E0E Ctrl/\u2318+K\uFF0C\u63D0\u4F9B\u4E2D\u6587\u6B63\u6587\u591A\u7247\u6BB5\u68C0\u7D22\u4E0E\u591A\u5206\u7C7B\u547D\u4EE4\u9762\u677F\u3002\u82E5\u60F3\u4F7F\u7528\u5176\u4ED6\u63D2\u4EF6\uFF08\u5982 Claude Style\uFF09\u7684\u641C\u7D22\u529F\u80FD\uFF0C\u53EF\u5173\u95ED\u6B64\u9879\u3002",
    "settings.enhancedSearch.disabledNotice": "\u5DF2\u5173\u95ED\u589E\u5F3A\u641C\u7D22\u9762\u677F\uFF0C\u5F53\u524D\u672A\u68C0\u6D4B\u5230\u5176\u4ED6\u63D2\u4EF6\u641C\u7D22\u5165\u53E3\uFF0C\u53EF\u5728\u300C\u66F4\u597D\u7684\u5DE5\u4F5C\u533A\u300D\u8BBE\u7F6E\u4E2D\u91CD\u65B0\u5F00\u542F\u3002",
    "settings.statusDots": "\u542F\u7528\u5706\u70B9\u72B6\u6001",
    "settings.statusDots.hint": "\u4F1A\u8BDD\u884C\u4F7F\u7528\u63D2\u4EF6\u7ED8\u5236\u7684\u7EDF\u4E00 6px \u72B6\u6001\u70B9(\u8FD0\u884C\u6A59 / \u5F85\u4EA4\u4E92\u7425\u73C0 / \u5B8C\u6210\u7EFF);\u5173\u95ED\u540E\u8FD8\u539F\u4E3A\u5BBF\u4E3B\u539F\u751F\u7684\u72B6\u6001\u706F\u6837\u5F0F,\u6807\u7B7E\u9875\u4E5F\u4E0D\u518D\u663E\u793A\u72B6\u6001\u70B9\u3002",
    "settings.compactChains": "\u5355\u94FE\u5206\u7EC4\u6298\u53E0\u663E\u793A",
    "settings.compactChains.hint": "\u5355\u5C42\u94FE\u5408\u5E76\u4E3A\u4E00\u884C,\u51FA\u73B0\u591A\u4E2A\u5B50\u7EA7\u65F6\u81EA\u52A8\u5C55\u5F00\u4E3A\u6811\u72B6;\u62D6\u62FD\u5DE5\u4F5C\u533A\u671F\u95F4\u5355\u94FE\u4E34\u65F6\u5C55\u5F00\u56DE\u6587\u4EF6\u5939\u6811,\u53EF\u653E\u5165\u4EFB\u610F\u4E00\u7EA7;\u5C55\u5F00\u72B6\u6001\u4E0E\u81EA\u5B9A\u4E49\u5916\u89C2\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002",
    "settings.statusPulse": "\u72B6\u6001\u547C\u5438\u706F",
    "settings.statusPulse.hint": "\u88AB\u6298\u53E0\u85CF\u8D77\u7684\u72B6\u6001\u706F(\u5B8C\u6210\u7EFF / \u8FD0\u884C\u6A59 / \u5F85\u4EA4\u4E92\u7425\u73C0)\u6CBF\u5C42\u7EA7\u5411\u5916\u5192\u6CE1:\u5DE5\u4F5C\u533A\u4E0E\u5206\u7EC4\u884C\u4EE5\u56FE\u6807\u547C\u5438\u53D1\u5149(\u989C\u8272\u968F\u72B6\u6001,\u81EA\u5B9A\u4E49\u8FC7\u53D1\u5149\u7684\u6807\u9898\u4E00\u8D77\u547C\u5438),\u4F1A\u8BDD\u5206\u7EC4\u884C\u663E\u793A\u547C\u5438\u72B6\u6001\u706F;\u9ED8\u8BA4\u5F00\u542F,\u53EF\u5728\u6B64\u5173\u95ED\u3002",
    "custom.title": "\u81EA\u5B9A\u4E49\u5916\u89C2",
    "custom.color": "\u989C\u8272",
    "custom.glow": "\u53D1\u5149",
    "custom.preview": "\u5B9E\u65F6\u9884\u89C8",
    "custom.preview.sample": "\u5DE5\u4F5C\u533A\u793A\u4F8B",
    "custom.weight": "\u5B57\u4F53\u7C97\u7EC6",
    "custom.weight.regular": "\u5E38\u89C4",
    "custom.weight.medium": "\u4E2D",
    "custom.weight.semibold": "\u534A\u7C97",
    "custom.weight.bold": "\u7C97",
    "custom.shadow": "\u5B57\u4F53\u9634\u5F71",
    "custom.weak": "\u5F31",
    "custom.medium": "\u4E2D",
    "custom.strong": "\u5F3A",
    "custom.icon": "\u56FE\u6807",
    "custom.icon.solid": "\u5B9E\u5FC3\u6587\u4EF6\u5939",
    "custom.icon.outline": "\u7A7A\u5FC3\u6587\u4EF6\u5939",
    "custom.icon.none": "\u4E0D\u663E\u793A",
    "custom.none": "\u4E0D\u663E\u793A",
    "custom.reset": "\u6E05\u9664\u81EA\u5B9A\u4E49",
    "custom.done": "\u5B8C\u6210",
    "settings.on": "\u5F00",
    "settings.off": "\u5173",
    "flow.title": "\u6DFB\u52A0\u5DE5\u4F5C\u533A",
    "flow.picked": "\u6240\u9009\u6587\u4EF6\u5939",
    "flow.section": "\u6240\u5C5E\u5206\u533A",
    "flow.section.none": "\u4E0D\u5206\u533A\uFF08\u9879\u76EE\uFF09",
    "flow.section.heading": "\u5206\u533A",
    "flow.section.new": "\u65B0\u5EFA\u5206\u533A\u2026",
    "flow.section.name": "\u5206\u533A\u540D\u79F0",
    "flow.section.empty": "\u5206\u533A\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A",
    "flow.section.exists": "\u5206\u533A\u5DF2\u5B58\u5728",
    "flow.section.hint": "\u76F4\u63A5\u70B9\u9009\u5206\u533A\uFF0C\u65B0\u5DE5\u4F5C\u533A\u521B\u5EFA\u540E\u5373\u5E76\u5165\u8BE5\u5206\u533A\uFF1B\u968F\u65F6\u53EF\u5728\u53F3\u952E\u83DC\u5355\u4E2D\u8C03\u6574",
    "flow.parent": "\u6240\u5C5E\u5206\u7EC4",
    "flow.parentHint": "\u5728\u201C\u9879\u76EE\u201D\u533A\u57DF\u6309\u540D\u79F0\u8DEF\u5F84\u5D4C\u5957\uFF0C\u4F8B\u5982 web/frontend\uFF1B\u7559\u7A7A\u8868\u793A\u4E0D\u5D4C\u5957",
    "flow.parent.root": "\u4E0D\u5D4C\u5957\uFF08\u6839\u7EA7\uFF09",
    "flow.parent.heading": "\u5DF2\u6709\u5206\u7EC4",
    "flow.parent.new": "\u65B0\u5EFA\u5206\u7EC4\u300C{path}\u300D",
    "flow.parent.empty": "\u8FD8\u6CA1\u6709\u5206\u7EC4\uFF0C\u76F4\u63A5\u8F93\u5165\u8DEF\u5F84\u5373\u53EF\u65B0\u5EFA",
    "flow.preview": "\u6807\u9898\uFF1A{title}",
    "flow.preview.section": "\u6807\u9898\uFF1A{title} \xB7 \u5E76\u5165\u5206\u533A\u300C{name}\u300D",
    "flow.creating": "\u6B63\u5728\u521B\u5EFA\u2026",
    "error.title": "\u51FA\u9519\u4E86",
    "cancel": "\u53D6\u6D88",
    "create": "\u521B\u5EFA",
    "confirm": "\u786E\u5B9A",
    "close": "\u5173\u95ED",
    "ws.rename.title": "\u91CD\u547D\u540D\u5DE5\u4F5C\u533A",
    "ws.rename.hint": "\u540D\u79F0\u4E2D\u7684 / \u5373\u5C42\u7EA7\u5206\u7EC4,\u4F8B\u5982 web/\u524D\u7AEF",
    "ws.delete.title": "\u5220\u9664\u5DE5\u4F5C\u533A",
    "ws.delete.body": "\u4EC5\u79FB\u9664\u5DE5\u4F5C\u533A\u767B\u8BB0,\u76EE\u5F55\u548C\u4F1A\u8BDD\u8BB0\u5F55\u90FD\u4F1A\u4FDD\u7559\u3002\u786E\u5B9A\u5220\u9664\u300C{name}\u300D?",
    "folder.new.title": "\u65B0\u5EFA\u5206\u7EC4",
    "folder.new.hint": "\u5206\u7EC4\u8DEF\u5F84,\u53EF\u7528 / \u8868\u793A\u591A\u7EA7,\u4F8B\u5982 web/\u524D\u7AEF",
    "folder.rename.title": "\u91CD\u547D\u540D\u5206\u7EC4",
    "folder.rename.hint": "\u91CD\u547D\u540D\u4F1A\u540C\u6B65\u66F4\u65B0\u7EC4\u5185\u6240\u6709\u5DE5\u4F5C\u533A\u540D\u79F0",
    "folder.delete.body": "\u5220\u9664\u7A7A\u5206\u7EC4\u300C{name}\u300D?",
    "folder.error.empty": "\u5206\u7EC4\u8DEF\u5F84\u4E0D\u80FD\u4E3A\u7A7A",
    "folder.error.exists": "\u5206\u7EC4\u5DF2\u5B58\u5728",
    "folder.error.notEmpty": "\u5206\u7EC4\u5185\u8FD8\u6709\u5DE5\u4F5C\u533A,\u65E0\u6CD5\u5220\u9664",
    "wgroup.menu": "\u5206\u533A",
    "wgroup.projects": "\u9879\u76EE",
    "wgroup.unassigned": "\u672A\u5206\u533A\uFF08\u9879\u76EE\uFF09",
    "wgroup.new": "\u65B0\u5EFA\u5206\u533A\u2026",
    "wgroup.new.title": "\u65B0\u5EFA\u5206\u533A",
    "wgroup.hint": "\u5206\u533A\u540D\u79F0\uFF1B\u5DE5\u4F5C\u533A\u4E0E\u4F1A\u8BDD\u7684\u540D\u79F0\u3001\u76EE\u5F55\u4FDD\u6301\u539F\u6837",
    "wgroup.rename": "\u91CD\u547D\u540D\u5206\u533A",
    "wgroup.delete": "\u5220\u9664\u5206\u533A",
    "wgroup.delete.body": "\u5220\u9664\u300C{name}\u300D\uFF1F\u7EC4\u5185\u5DE5\u4F5C\u533A\u5C06\u79FB\u56DE\u201C\u9879\u76EE\u201D\uFF0C\u5355\u72EC\u5206\u533A\u7684\u4F1A\u8BDD\u56DE\u5230\u6240\u5C5E\u5DE5\u4F5C\u533A\uFF0C\u5DE5\u4F5C\u533A\u4E0E\u4F1A\u8BDD\u90FD\u4F1A\u4FDD\u7559\u3002",
    "wgroup.followWorkspace": "\u8DDF\u968F\u6240\u5C5E\u5DE5\u4F5C\u533A",
    "wgroup.error.empty": "\u5206\u533A\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A",
    "wgroup.error.exists": "\u5206\u533A\u5DF2\u5B58\u5728",
    "sessions.more": "\u8FD8\u6709\u66F4\u591A\u4F1A\u8BDD",
    "pinned.workspaces": "\u5DF2\u7F6E\u9876\u5DE5\u4F5C\u533A",
    "menu.pinWorkspace": "\u7F6E\u9876\u5DE5\u4F5C\u533A",
    "menu.unpinWorkspace": "\u53D6\u6D88\u7F6E\u9876\u5DE5\u4F5C\u533A",
    "wsFilter.follow": "\u8DDF\u968F\u5168\u5C40\u7B5B\u9009",
    "wsFilter.badge": "\u7B5B\u9009",
    "settings.density": "\u884C\u5BC6\u5EA6",
    "settings.density.comfortable": "\u8212\u9002",
    "settings.density.compact": "\u7D27\u51D1",
    "settings.density.dense": "\u5BC6\u96C6",
    "settings.density.hint": "\u8C03\u6574\u4F1A\u8BDD\u884C\u4E0E\u5206\u7EC4\u884C\u7684\u884C\u9AD8\u3001\u5B57\u53F7\u548C\u5934\u90E8\u95F4\u8DDD\uFF1B\u6811\u3001\u6807\u7B7E\u4E0E\u83DC\u5355\u4FDD\u6301\u539F\u5C3A\u5BF8\u3002",
    "settings.sessionLimit": "\u6BCF\u4E2A\u5DE5\u4F5C\u533A\u663E\u793A\u6761\u6570",
    "settings.sessionLimit.5": "5 \u6761",
    "settings.sessionLimit.10": "10 \u6761",
    "settings.sessionLimit.20": "20 \u6761",
    "settings.sessionLimit.all": "\u5168\u90E8",
    "settings.sessionLimit.hint": "\u8D85\u51FA\u90E8\u5206\u5728\u5217\u8868\u5E95\u90E8\u663E\u793A\u300C\u8FD8\u6709\u66F4\u591A\u4F1A\u8BDD\u300D\uFF0C\u6EDA\u52A8\u5230\u90A3\u91CC\u81EA\u52A8\u52A0\u8F7D\u4E0B\u4E00\u6863\uFF1B\u6BCF\u4E2A\u5DE5\u4F5C\u533A\u8BB0\u4F4F\u81EA\u5DF1\u52A0\u8F7D\u5230\u7B2C\u51E0\u6863\uFF0C\u6536\u8D77\u5DE5\u4F5C\u533A\u4E0D\u4F1A\u91CD\u7F6E\u3002",
    "settings.badges": "\u663E\u793A\u884C\u89D2\u6807",
    "settings.badges.hint": "\u4F1A\u8BDD\u884C\u7684\u5F52\u6863 / \u7F6E\u9876 / \u65E5\u7A0B\u5C0F\u89D2\u6807\uFF1B\u5173\u95ED\u540E\u884C\u4ECD\u4FDD\u7559\uFF0C\u53EA\u662F\u4E0D\u518D\u663E\u793A\u8FD9\u4E9B\u88C5\u9970\u6807\u8BB0\u3002",
    "settings.autoColor": "\u65B0\u589E\u9879\u81EA\u52A8\u914D\u8272",
    "settings.autoColor.hint": "\u65B0\u5EFA\u5DE5\u4F5C\u533A\u6216\u5206\u7EC4\u65F6\uFF0C\u6309\u540D\u79F0\u7A33\u5B9A\u5206\u914D\u4E00\u4E2A\u8C03\u8272\u677F\u989C\u8272\uFF1B\u53EF\u5728\u81EA\u5B9A\u4E49\u5916\u89C2\u91CC\u6539\u6389\u6216\u6E05\u9664\u3002",
    "custom.stroke": "\u5B57\u4F53\u63CF\u8FB9",
    "search.section.content": "\u5185\u5BB9",
    "search.section.commands": "\u8BBE\u7F6E\u4E0E\u64CD\u4F5C",
    "search.hitCount": "{n} \u5904\u547D\u4E2D",
    "search.role.user": "\u95EE",
    "search.role.assistant": "\u7B54",
    "search.question": "\u95EE\u9898",
    "search.jumpMissed": "\u5DF2\u6253\u5F00\u4F1A\u8BDD\uFF0C\u4F46\u6CA1\u6709\u5728\u9875\u9762\u4E0A\u5B9A\u4F4D\u5230\u547D\u4E2D\u6BB5\u843D\u3002",
    "search.archived": "\u5DF2\u5F52\u6863",
    "search.archivedNotOpenable": "\u5DF2\u5F52\u6863\u4F1A\u8BDD\u65E0\u6CD5\u76F4\u63A5\u6253\u5F00\uFF0C\u8BF7\u5148\u53D6\u6D88\u5F52\u6863\u3002",
    "search.unarchive": "\u53D6\u6D88\u5F52\u6863",
    "search.clear": "\u6E05\u7A7A\u641C\u7D22",
    "search.current": "\u5F53\u524D",
    "search.tab.all": "\u5168\u90E8",
    "search.tab.session": "\u4F1A\u8BDD",
    "search.tab.project": "\u9879\u76EE",
    "search.tab.plugin": "\u63D2\u4EF6",
    "search.tab.skill": "\u6280\u80FD",
    "search.tab.shortcut": "\u5FEB\u6377\u952E",
    "search.tab.command": "\u64CD\u4F5C",
    "search.section.actions": "\u64CD\u4F5C",
    "search.section.project": "\u9879\u76EE",
    "search.section.plugin": "\u63D2\u4EF6",
    "search.section.skill": "\u6280\u80FD",
    "search.section.shortcut": "\u5FEB\u6377\u952E",
    "search.action.plugins": "\u63D2\u4EF6",
    "search.action.settings": "\u8BBE\u7F6E",
    "search.action.shortcuts": "\u952E\u76D8\u5FEB\u6377\u952E",
    "search.foot.close": "\u5173\u95ED",
    "search.foot.tab": "\u5207\u6362\u5206\u7C7B",
    "search.foot.open": "\u6253\u5F00",
    "search.conflict.label": "\u641C\u7D22\u9762\u677F\u5207\u6362\u8BF4\u660E",
    "search.conflict.tip": "\u5982\u9700\u4F7F\u7528\u5176\u4ED6\u63D2\u4EF6\uFF08\u5982 Claude Style\uFF09\u7684\u641C\u7D22\u529F\u80FD\uFF0C\u53EF\u5728\u300C\u66F4\u597D\u7684\u5DE5\u4F5C\u533A\u300D\u63D2\u4EF6\u8BBE\u7F6E\u4E2D\u5173\u95ED\u300C\u542F\u7528\u589E\u5F3A\u641C\u7D22\u9762\u677F\u300D\u3002"
  };

  // src/client/i18n/en.ts
  var en = {
    "title": "Workspaces",
    "search.placeholder": "Search chats",
    "search.label": "Search sessions",
    "search.results": "Search results",
    "search.section.chats": "Chats",
    "search.empty": "No matching sessions",
    "search.emptyRecent": "No recent sessions",
    "search.pending": "Searching session history\u2026",
    "search.hasMore": "Showing the first {n} results \u2014 refine your query.",
    "search.scope": "Content",
    "search.scope.title": "Also search message content",
    "search.scope.unavailable": "Host content index is off",
    "search.scope.offlineHint": "Content search is unavailable; the panel matches session titles only.",
    "search.failed": "Content search failed: {reason}",
    "search.indexing": "Building the content index (first run only)\u2026",
    "add": "Add workspace",
    "browse.title": "Select workspace directory",
    "browse.home": "Home",
    "browse.loading": "Reading folders\u2026",
    "browse.empty": "No subfolders",
    "browse.truncated": "Too many folders to list; only the beginning is shown.",
    "browse.retry": "Retry",
    "browse.newFolder": "New folder",
    "browse.folderName": "Folder name",
    "browse.folderEmpty": "Folder name cannot be empty",
    "browse.create": "Create",
    "browse.creating": "Creating\u2026",
    "browse.showHidden": "Show hidden folders",
    "browse.pickHint": "Open a subfolder or pick the current one",
    "browse.open": "Pick this folder",
    "rail.search": "Search",
    "rail.add": "Add workspace",
    "empty": "No workspaces yet",
    "empty.archived": "No archived sessions",
    "empty.sessions": "No sessions match this filter",
    "empty.showAll": "Show all conversations",
    "session.new": "New session",
    "group.ungrouped": "Ungrouped",
    "sessions.expand": "Show {n} more sessions",
    "sessions.collapse": "Collapse",
    "time.now": "now",
    "time.minutes": "{n}min",
    "time.hours": "{n}h",
    "time.days": "{n}d",
    "time.months": "{n}mo",
    "time.years": "{n}y",
    "time.ago": "{t} ago",
    "status.idle": "Idle",
    "status.running": "Running",
    "status.completed": "Completed",
    "status.approval": "Waiting for approval",
    "status.planReview": "Waiting for plan review",
    "status.question": "Waiting for answer",
    "status.subagents": "{n} subagent(s) running",
    "status.failed": "Failed \u2014 action needed",
    "state.short.warning": "waiting",
    "state.short.ongoing": "running",
    "state.short.failed": "failed",
    "state.short.done": "done",
    "filter.label": "Filter sessions by status",
    "filter.all": "All",
    "pending.header": "Needs you",
    "pending.toggle": "Expand or collapse the sessions that need you",
    "pending.hide": "Hide the needs-you overview",
    "pending.archivedBadge": "archived included",
    "schedule.active": "Has active scheduled task",
    "menu.rename": "Rename",
    "menu.renameSession": "Rename session",
    "menu.archiveSession": "Archive session",
    "menu.deleteSession": "Delete session",
    "menu.openDirectory": "Open in File Explorer",
    "menu.copyDirectory": "Copy working directory",
    "menu.copySessionId": "Copy session ID",
    "menu.refresh": "Refresh",
    "menu.deleteUnavailable": "Session deletion service is unavailable",
    "session.delete.title": "Permanently delete session?",
    "session.delete.body": 'Delete "{name}"? Session records and attachments will be permanently deleted, and running tasks will stop. This cannot be undone.',
    "session.delete.confirm": "Delete",
    "session.delete.busy": "Deleting\u2026",
    "session.delete.done": "Session deleted",
    "session.delete.cleanupWarning": "Session files were deleted, but list synchronization is incomplete. Please refresh the page.",
    "session.delete.failed": "Session deletion failed: {reason}",
    "copy.directory.done": "Working directory copied",
    "copy.sessionId.done": "Session ID copied",
    "copy.failed": "Copy failed. Check clipboard permissions.",
    "menu.delete": "Delete",
    "menu.fork": "Fork",
    "menu.archive": "Archive",
    "menu.unarchive": "Unarchive",
    "menu.more": "More actions",
    "session.archived": "Archived",
    "session.archivedHint": "Unarchive this session before opening it.",
    "menu.openTab": "Open in a new tab",
    "tabs.label": "Session tabs",
    "tabs.close": "Close tab",
    "tabs.ongoing": "Running",
    "tabs.done": "Finished, unread",
    "tabs.warning": "Waiting for you",
    "tabs.menu": "All tabs",
    "tabs.menuCount": "{n} open tabs",
    "tabs.menuHint": "Click to switch, right-click for the session menu",
    "tabs.pin": "Pin tab",
    "tabs.unpin": "Unpin tab",
    "tabs.closeOthers": "Close other tabs",
    "tabs.closeHistory": "Close older tabs",
    "tabs.manage": "Tabs",
    "menu.newSubfolder": "New subfolder",
    "menu.newSubWorkspace": "New workspace here",
    "menu.renameFolder": "Rename folder",
    "menu.removeFolder": "Delete folder",
    "menu.renameSgroup": "Rename session group",
    "menu.pin": "Pin",
    "menu.unpin": "Unpin",
    "view.label": "View settings",
    "view.grouping": "Group by",
    "view.workspaces": "Workspace",
    "view.projects": "Workspace tree",
    "view.flat": "Single list",
    "view.time": "Time",
    "view.sort": "Sort by",
    "view.sort.manual": "Manual order",
    "view.sort.latest": "Recently updated",
    "view.filter": "Filter sessions",
    "view.filter.hide": "Hide archived",
    "view.filter.show": "All conversations (including archived)",
    "view.filter.only": "Archived only",
    "view.pending": "Needs-you overview",
    "view.pendingArchived": "Include archived sessions in the needs-you list",
    "view.time.direction": "Time direction",
    "view.time.hint": "The time view uses update-time buckets and cannot be manually reordered.",
    "view.flat.hint": "Manual list order follows workspace and session order. Drag in a workspace view to reorder.",
    "view.time.latest": "Latest first",
    "view.time.oldest": "Oldest first",
    "view.hint": "Grouping, sorting and archive visibility are saved independently. Recency changes display order only; manual mode restores the original order. Drag reordering is disabled during automatic sorting.",
    "bucket.today": "Today",
    "bucket.yesterday": "Yesterday",
    "bucket.week": "Last 7 days",
    "bucket.month": "Last 30 days",
    "bucket.earlier": "Earlier",
    "pinned.header": "Pinned",
    "settings.title": "Better Workspaces",
    "settings.desc": "Workspace tree appearance and folding preferences",
    "settings.expand": "Expand",
    "settings.collapse": "Collapse",
    "settings.showTabs": "Show session tabs",
    "settings.minTabWidth": "Minimum tab width",
    "settings.maxTabWidth": "Maximum tab width",
    "settings.showTabs.hint": "Draw the session tab strip in the conversation header; turning it off hides the strip and restores the shell's native header layout (the session title and actions return to their original spots).",
    "settings.newTabOnClick": "Open sidebar clicks in a new tab",
    "settings.newTabOnClick.hint": "On by default: clicking a sidebar session always opens its own tab, so it never throws away the page you are reading. Turn it off to restore replace-in-place. Shift+click inverts the gesture either way: replace while this is on, open a new tab while it is off.",
    "settings.enhancedSearch": "Enhanced search panel",
    "settings.enhancedSearch.hint": "On by default: owns the sidebar search button and Ctrl/\u2318+K with CJK full-text snippets and category tabs. Turn this off if you prefer another plugin's search (such as Claude Style).",
    "settings.enhancedSearch.disabledNotice": "Enhanced search panel is off and no external search trigger was found. Re-enable it in Better Workspaces settings.",
    "settings.statusDots": "Enable status dots",
    "settings.statusDots.hint": "Session rows use the plugin-drawn 6px status dots (running orange / pending amber / done green); turning it off restores the host's native status-light style and hides the dots in the tab strip.",
    "settings.compactChains": "Merge single-child chains",
    "settings.compactChains.hint": "Single-child chains merge into one row; levels with multiple children expand as a tree. Chains re-expand into folder rows while you drag a workspace, so it can drop into any level. State and custom styling persist in this browser.",
    "settings.statusPulse": "Status breathing light",
    "settings.statusPulse.hint": "Status dots hidden by collapse (done green / running orange / pending amber) bubble outward: workspace and folder rows breathe on their icon in the status color (custom-glow labels breathe along), session-group rows show a breathing dot; on by default, turn it off here.",
    "custom.title": "Customize",
    "custom.color": "Color",
    "custom.glow": "Glow",
    "custom.preview": "Live preview",
    "custom.preview.sample": "Workspace sample",
    "custom.weight": "Font weight",
    "custom.weight.regular": "Regular",
    "custom.weight.medium": "Medium",
    "custom.weight.semibold": "Semi-bold",
    "custom.weight.bold": "Bold",
    "custom.shadow": "Font shadow",
    "custom.weak": "Subtle",
    "custom.medium": "Medium",
    "custom.strong": "Strong",
    "custom.icon": "Icon",
    "custom.icon.solid": "Solid folder",
    "custom.icon.outline": "Outline folder",
    "custom.icon.none": "Hidden",
    "custom.none": "None",
    "custom.reset": "Clear custom style",
    "custom.done": "Done",
    "settings.on": "On",
    "settings.off": "Off",
    "flow.title": "Add workspace",
    "flow.picked": "Chosen folder",
    "flow.section": "Section",
    "flow.section.none": "No section (Projects)",
    "flow.section.heading": "Sections",
    "flow.section.new": "New section\u2026",
    "flow.section.name": "Section name",
    "flow.section.empty": "Section name cannot be empty",
    "flow.section.exists": "That section already exists",
    "flow.section.hint": "Pick a section here and the new workspace joins it right away; change it later from the context menu.",
    "flow.parent": "Name-path group",
    "flow.parentHint": "Nests inside the Projects area by name path, e.g. web/frontend; leave empty for no nesting",
    "flow.parent.root": "No nesting (root)",
    "flow.parent.heading": "Existing groups",
    "flow.parent.new": "New group \u201C{path}\u201D",
    "flow.parent.empty": "No groups yet \u2014 type a path to create one",
    "flow.preview": "Title: {title}",
    "flow.preview.section": "Title: {title} \xB7 joins section \u201C{name}\u201D",
    "flow.creating": "Creating\u2026",
    "error.title": "Something went wrong",
    "cancel": "Cancel",
    "create": "Create",
    "confirm": "OK",
    "close": "Close",
    "ws.rename.title": "Rename workspace",
    "ws.rename.hint": "Use / inside the name to nest, e.g. web/frontend",
    "ws.delete.title": "Delete workspace",
    "ws.delete.body": 'Only the workspace registration is removed; the directory and session logs remain. Delete "{name}"?',
    "folder.new.title": "New folder",
    "folder.new.hint": "Folder path; nest with /, e.g. web/frontend",
    "folder.rename.title": "Rename folder",
    "folder.rename.hint": "Renaming updates every workspace title inside the folder",
    "folder.delete.body": 'Delete empty folder "{name}"?',
    "folder.error.empty": "Folder path must not be empty",
    "folder.error.exists": "Folder already exists",
    "folder.error.notEmpty": "Folder still contains workspaces",
    "wgroup.menu": "Section",
    "wgroup.projects": "Projects",
    "wgroup.unassigned": "Ungrouped (Projects)",
    "wgroup.new": "New section\u2026",
    "wgroup.new.title": "New section",
    "wgroup.hint": "Section name; workspace and session names and directories stay unchanged",
    "wgroup.rename": "Rename section",
    "wgroup.delete": "Delete section",
    "wgroup.delete.body": 'Delete "{name}"? Its workspaces return to Projects and individually sectioned sessions return to their workspace. Workspaces and sessions will be retained.',
    "wgroup.followWorkspace": "Follow workspace",
    "wgroup.error.empty": "Section name must not be empty",
    "wgroup.error.exists": "Section already exists",
    "sessions.more": "More sessions",
    "pinned.workspaces": "Pinned workspaces",
    "menu.pinWorkspace": "Pin workspace",
    "menu.unpinWorkspace": "Unpin workspace",
    "wsFilter.follow": "Follow global filter",
    "wsFilter.badge": "filter",
    "settings.density": "Row density",
    "settings.density.comfortable": "Comfortable",
    "settings.density.compact": "Compact",
    "settings.density.dense": "Dense",
    "settings.density.hint": "Adjusts row height, type size and header spacing; the tree, tabs and menus keep their own sizes.",
    "settings.sessionLimit": "Sessions per workspace",
    "settings.sessionLimit.5": "5",
    "settings.sessionLimit.10": "10",
    "settings.sessionLimit.20": "20",
    "settings.sessionLimit.all": "All",
    "settings.sessionLimit.hint": 'Sessions beyond the budget collapse into a "More sessions" footer that loads the next tier as it scrolls into view. Each workspace remembers its own tier; collapsing it never resets the count.',
    "settings.badges": "Show row badges",
    "settings.badges.hint": "The small archive / pin / schedule marks on session rows. Turning them off keeps the rows and only drops the decoration.",
    "settings.autoColor": "Auto-colour new items",
    "settings.autoColor.hint": "A new workspace or folder gets a stable palette colour from its name. Change or clear it later in the appearance dialog.",
    "custom.stroke": "Text outline",
    "search.section.content": "Content",
    "search.section.commands": "Settings & actions",
    "search.hitCount": "{n} hits",
    "search.role.user": "Q",
    "search.role.assistant": "A",
    "search.question": "Question",
    "search.jumpMissed": "Opened the session, but the matching passage could not be located on the page.",
    "search.archived": "Archived",
    "search.archivedNotOpenable": "Archived sessions cannot be opened directly. Unarchive first.",
    "search.unarchive": "Unarchive",
    "search.clear": "Clear search",
    "search.current": "Current",
    "search.tab.all": "All",
    "search.tab.session": "Sessions",
    "search.tab.project": "Projects",
    "search.tab.plugin": "Plugins",
    "search.tab.skill": "Skills",
    "search.tab.shortcut": "Shortcuts",
    "search.tab.command": "Actions",
    "search.section.actions": "Actions",
    "search.section.project": "Projects",
    "search.section.plugin": "Plugins",
    "search.section.skill": "Skills",
    "search.section.shortcut": "Shortcuts",
    "search.action.plugins": "Plugins",
    "search.action.settings": "Settings",
    "search.action.shortcuts": "Keyboard shortcuts",
    "search.foot.close": "Close",
    "search.foot.tab": "Filters",
    "search.foot.open": "Open",
    "search.conflict.label": "About switching search panels",
    "search.conflict.tip": `To use another plugin's search (such as Claude Style), turn off "Enhanced search panel" in Better Workspaces settings.`
  };

  // src/client/core/text.ts
  var cls = (...xs) => xs.filter(Boolean).join(" ");
  var basename = (p) => {
    if (!p) return "";
    const s = String(p).replace(/[\\/]+$/, "");
    const i = Math.max(s.lastIndexOf("/"), s.lastIndexOf("\\"));
    return i === -1 ? s : s.slice(i + 1);
  };
  var splitPlainSegs = (text) => {
    const s = String(text || "");
    const schemeAt = s.indexOf("://");
    if (schemeAt === -1) return s.split("/").map((x) => x.trim()).filter(Boolean);
    const cut = s.lastIndexOf("/", schemeAt);
    const segs = (cut === -1 ? "" : s.slice(0, cut)).split("/").map((x) => x.trim()).filter(Boolean);
    const tail = s.slice(cut + 1).trim();
    if (tail !== "") segs.push(tail);
    return segs;
  };
  var splitTitleSegs = (title) => {
    const s = String(title || "");
    if (!/["“]/.test(s)) return splitPlainSegs(s);
    const out = [];
    let plain = "";
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (ch === '"' || ch === "\u201C") {
        const close = ch === "\u201C" ? "\u201D" : '"';
        const j = s.indexOf(close, i + 1);
        if (j === -1) {
          plain += ch;
          i += 1;
          continue;
        }
        for (const seg of splitPlainSegs(plain)) out.push(seg);
        plain = "";
        const end = j + 1;
        const quoted = s.slice(i, end).trim();
        if (quoted !== "") out.push(quoted);
        i = end;
        continue;
      }
      plain += ch;
      i += 1;
    }
    for (const seg of splitPlainSegs(plain)) out.push(seg);
    return out;
  };
  var normPath = (p) => splitTitleSegs(p).join("/");
  var abbreviateHome = (path) => {
    const value = typeof path === "string" ? path.trim() : "";
    if (value === "") return "";
    const unix = /^\/(?:Users|home)\/[^/]+\/?([\s\S]*)$/.exec(value);
    if (unix !== null) return unix[1] === "" ? "~" : "~/" + unix[1];
    const windows = /^[A-Za-z]:\\Users\\[^\\]+\\?([\s\S]*)$/.exec(value);
    if (windows !== null) return windows[1] === "" ? "~" : "~\\" + windows[1];
    return value;
  };

  // src/client/core/time.ts
  var bucketOf = (updatedAt, now) => {
    const t = Number(updatedAt) || 0;
    if (t <= 0) return "earlier";
    const n = new Date(now);
    const today = new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime();
    if (t >= today) return "today";
    if (t >= today - 864e5) return "yesterday";
    if (t >= today - 7 * 864e5) return "week";
    if (t >= today - 30 * 864e5) return "month";
    return "earlier";
  };
  var BUCKET_ORDER = ["today", "yesterday", "week", "month", "earlier"];
  var FALLBACK_UNITS = { minutes: "m", hours: "h", days: "d", months: "mo", years: "y" };
  var agoLabel = (updatedAt, now, t, relativeTime) => {
    const compact = timeLabel(updatedAt, now, t, relativeTime);
    if (compact === "") return "";
    const r = typeof relativeTime === "function" ? relativeTime(updatedAt, now) : null;
    if (!r || r.unit === "now") return compact;
    const tightened = compact.replace(/(\d)\s+(?=[\u3400-\u9fff])/g, "$1");
    const ago = t("time.ago", { t: tightened });
    if (typeof ago === "string" && ago !== "" && ago !== "time.ago") return ago;
    return compact;
  };
  var timeLabel = (updatedAt, now, t, relativeTime) => {
    if (typeof relativeTime !== "function") return "";
    const r = relativeTime(updatedAt, now);
    if (!r) return "";
    if (r.unit === "now") return t("time.now");
    const key = "time." + r.unit;
    const count = r.n ?? 0;
    const out = t(key, { n: count });
    if (typeof out === "string" && out !== "" && out !== key) return out;
    return String(count) + (FALLBACK_UNITS[r.unit] || "");
  };

  // src/client/core/view.ts
  var VIEW_MODES = ["workspaces", "projects", "flat", "time"];
  var ARCHIVED_FILTERS = ["hide", "show", "only"];
  var DENSITY_MODES = ["comfortable", "compact", "dense"];
  var SESSION_LIMIT_CHOICES = [5, 10, 20, 0];
  var TAB_WIDTHS = {
    minTabWidth: { min: 56, max: 120, fallback: 72 },
    maxTabWidth: { min: 120, max: 480, fallback: 200 }
  };
  function tabWidth(key, value) {
    const { min, max, fallback } = TAB_WIDTHS[key];
    if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
    return Math.max(min, Math.min(max, Math.round(value)));
  }
  var densityOf = (prefs) => {
    const value = (prefs || {}).density;
    return DENSITY_MODES.includes(value) ? value : "comfortable";
  };
  var archivedFilterOf = (global, overrides, workspaceId) => {
    if (workspaceId === null || workspaceId === void 0 || workspaceId === "") return global;
    const value = (overrides || {})[workspaceId];
    return ARCHIVED_FILTERS.includes(value) ? value : global;
  };
  var viewStateOf = (prefs) => {
    const p = prefs || {};
    const legacy = p.sortMode;
    let mode = "projects";
    if (VIEW_MODES.includes(p.viewMode)) mode = p.viewMode;
    else if (p.viewMode === void 0 && (legacy === "latest" || legacy === "oldest")) mode = "time";
    let dir = "latest";
    if (p.timeDirection === "oldest" || p.timeDirection === void 0 && legacy === "oldest") dir = "oldest";
    return {
      mode,
      dir,
      sortOrder: p.sortOrder === "latest" ? "latest" : "manual",
      archivedFilter: ARCHIVED_FILTERS.includes(p.archivedFilter) ? p.archivedFilter : "hide"
    };
  };
  var sessionVisible = (summary, current, archivedSet, archivedFilter = "hide") => {
    if (!summary || summary.origin === "subagent" || summary.blank && summary.id !== current) return false;
    const archived = archivedSet.has(summary.id);
    if (archivedFilter === "only") return archived;
    if (archivedFilter === "show") return true;
    return !archived;
  };
  var orderRows = (rows, sortOrder) => {
    if (sortOrder !== "latest") return rows.slice();
    return rows.slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  };
  var pendingKind = (entry) => {
    if (!entry) return void 0;
    const p = entry;
    return p.kind || p.status || p.type || "pending";
  };
  var pendingKindOf = (pending, id) => {
    if (!pending) return void 0;
    const source = pending;
    const p = typeof source.get === "function" ? source.get(id) : source[id];
    return pendingKind(p);
  };
  var statusPendingKindOf = (status) => {
    const p = status;
    return pendingKind(p && p.pendingInteraction);
  };
  var failedTurnOf = (summary) => {
    const values = summary?.projectionValues;
    return typeof (values && values.conversationContinuation) === "number";
  };
  var currentSessionIdOf = (list) => {
    const byId = list && list.byId;
    if (!byId) return null;
    for (const summary of Object.values(byId)) {
      if (!summary || !summary.retainedBy) continue;
      if ((summary.retainedBy.mainView || 0) > 0) return String(summary.id);
    }
    return null;
  };
  var sessionTitleOf = (summary, t) => {
    if (!summary) return "";
    if (summary.blank) return t("session.new");
    return String(summary.displayTitle || summary.title || "");
  };
  var hasActiveScheduleOf = (summary) => !!(summary && summary.projectionValues && Array.isArray(summary.projectionValues.schedule) && summary.projectionValues.schedule.length > 0);
  var subagentRunningCounts = (byId, runningOf) => {
    const children = /* @__PURE__ */ new Map();
    for (const id of Object.keys(byId || {})) {
      const summary = byId[id];
      const parentId = summary && (summary.parentId || summary.parentSessionId);
      if (!summary || !parentId) continue;
      let list = children.get(parentId);
      if (!list) {
        list = [];
        children.set(parentId, list);
      }
      list.push(summary);
    }
    const countFor = (rootId) => {
      let count = 0;
      const queue = (children.get(rootId) || []).slice();
      const seen = /* @__PURE__ */ new Set([rootId]);
      while (queue.length > 0) {
        const summary = queue.shift();
        if (!summary || seen.has(summary.id)) continue;
        seen.add(summary.id);
        const running = typeof runningOf === "function" ? runningOf(summary.id) === true : !!summary.running;
        if (running) count += 1;
        const kids = children.get(summary.id);
        if (kids) for (const kid of kids) queue.push(kid);
      }
      return count;
    };
    const counts = /* @__PURE__ */ new Map();
    for (const id of Object.keys(byId || {})) counts.set(id, countFor(id));
    return counts;
  };

  // src/client/core/tree.ts
  var flatSegs = (title) => {
    const text = String(title || "").trim();
    return text === "" ? [] : [text];
  };
  function buildSessionTree(rows, sortOrder = "manual", isUserTitle) {
    const root = { path: "", name: "", groups: [], sessions: [] };
    const byPath = /* @__PURE__ */ new Map([["", root]]);
    const ensure = (segs) => {
      let node = root;
      let key = "";
      for (const seg of segs) {
        key = key === "" ? seg : key + "/" + seg;
        let next = byPath.get(key);
        if (!next) {
          next = { path: key, name: seg, groups: [], sessions: [] };
          byPath.set(key, next);
          node.groups.push(next);
        }
        node = next;
      }
      return node;
    };
    for (const row of rows || []) {
      const segs = isUserTitle === void 0 || isUserTitle(row) ? splitTitleSegs(row.title) : flatSegs(row.title);
      const leaf = segs.length > 0 ? segs[segs.length - 1] : String(row.title || "");
      ensure(segs.slice(0, -1)).sessions.push({ ...row, leaf });
    }
    const sortRec = (node) => {
      for (const group of node.groups) sortRec(group);
      node.updatedAt = [...node.sessions, ...node.groups].reduce((latest, row) => Math.max(latest, row.updatedAt || 0), 0);
      if (sortOrder === "latest") {
        node.sessions = orderRows(node.sessions, sortOrder);
        node.groups.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0) || a.name.localeCompare(b.name, "zh"));
      } else node.groups.sort((a, b) => a.name.localeCompare(b.name, "zh"));
    };
    sortRec(root);
    return root;
  }
  var countSessionTree = (node) => node.sessions.length + node.groups.reduce((sum, group) => sum + countSessionTree(group), 0);
  var collectSessionRows = (node) => {
    const out = node.sessions.slice();
    for (const group of node.groups) out.push(...collectSessionRows(group));
    return out;
  };
  var findSessionGroup = (node, path) => {
    if (node.path === path) return node;
    for (const group of node.groups) {
      const hit = findSessionGroup(group, path);
      if (hit) return hit;
    }
    return null;
  };
  function folderPaths(value) {
    return Array.isArray(value) ? value : [];
  }
  function buildTree(items, explicitFolders, recency) {
    const root = { path: "", name: "", folders: [], workspaces: [] };
    const byPath = /* @__PURE__ */ new Map([["", root]]);
    const ensure = (segs) => {
      let node = root;
      let key = "";
      for (const seg of segs) {
        key = key === "" ? seg : key + "/" + seg;
        let next = byPath.get(key);
        if (!next) {
          next = { path: key, name: seg, folders: [], workspaces: [] };
          byPath.set(key, next);
          node.folders.push(next);
        }
        node = next;
      }
      return node;
    };
    for (const folder of folderPaths(explicitFolders)) {
      const segs = splitTitleSegs(normPath(folder));
      if (segs.length > 0) ensure(segs);
    }
    for (const workspace of items || []) {
      const segs = splitTitleSegs(workspace.title);
      const folderPath = segs.slice(0, -1).join("/");
      const leaf = segs.length > 0 ? segs[segs.length - 1] : basename(workspace.path) || String(workspace.title || "") || String(workspace.workspaceId || "");
      ensure(segs.slice(0, -1)).workspaces.push({
        workspaceId: workspace.workspaceId,
        title: String(workspace.title || ""),
        path: String(workspace.path || ""),
        sessionIds: Array.isArray(workspace.sessionIds) ? workspace.sessionIds : [],
        leaf,
        folderPath,
        updatedAt: recency ? recency.get(workspace.workspaceId) || 0 : 0
      });
    }
    const sortRec = (node) => {
      for (const child of node.folders) sortRec(child);
      node.updatedAt = [...node.workspaces, ...node.folders].reduce((latest, row) => Math.max(latest, row.updatedAt || 0), 0);
      if (recency) {
        node.workspaces = orderRows(node.workspaces, "latest");
        node.folders.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0) || a.name.localeCompare(b.name, "zh"));
      } else node.folders.sort((a, b) => a.name.localeCompare(b.name, "zh"));
    };
    sortRec(root);
    return root;
  }
  var buildWorkspaceList = (items, recency) => {
    const tree = buildTree(items, [], recency);
    const byId = /* @__PURE__ */ new Map();
    const collect = (node) => {
      for (const workspace of node.workspaces) byId.set(workspace.workspaceId, { ...workspace, leaf: workspace.title || workspace.leaf });
      for (const folder of node.folders) collect(folder);
    };
    collect(tree);
    const rows = (items || []).map((workspace) => byId.get(workspace.workspaceId));
    return { ...tree, folders: [], workspaces: orderRows(rows, recency ? "latest" : "manual") };
  };
  var countWorkspaces = (node) => node.kind === "ws" ? 1 : node.workspaces.length + node.folders.reduce((sum, folder) => sum + countWorkspaces(folder), 0);
  var materializeChain = (chain) => chain.kind === "ws" ? {
    kind: "ws",
    path: chain.path,
    segs: chain.segs,
    pure: chain.pure,
    workspace: {
      ...chain.workspace,
      leaf: chain.segs.join("/") + "/" + chain.pure,
      title: chain.workspace.title,
      folderPath: ""
    },
    folders: [],
    workspaces: []
  } : { ...chain, name: chain.segs.join("/") };
  function compressTree(node) {
    const folders = (node.folders || []).map(compressTree);
    const workspaces = node.workspaces || [];
    if (workspaces.length === 0 && folders.length === 1) {
      const child = folders[0];
      return {
        kind: child.kind,
        path: child.path,
        segs: [node.name].concat(child.segs || []),
        pure: child.pure,
        workspace: child.workspace,
        folders: child.folders,
        workspaces: child.workspaces
      };
    }
    if (folders.length === 0 && workspaces.length === 1) {
      return { kind: "ws", path: node.path, segs: [node.name], pure: workspaces[0].leaf, workspace: workspaces[0], folders: [], workspaces: [] };
    }
    return { kind: "folder", path: node.path, segs: [node.name], folders: folders.map(materializeChain), workspaces };
  }

  // src/client/host.ts
  var messageOf = (reason) => reason instanceof Error ? reason.message : String(reason);
  var SESSION_DELETE_ROUTE = "/dsh-workspace-plus/delete-session";
  var checkSessionDelete = async () => {
    const response = await fetch(SESSION_DELETE_ROUTE, { method: "GET" });
    if (response.status !== 405) return false;
    const result = await response.json();
    return result.error === "method-not-allowed";
  };
  var deleteSessionRecord = async (sessionId) => {
    const response = await fetch(SESSION_DELETE_ROUTE, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ sessionId })
    });
    const result = await response.json().catch(() => null);
    if (!response.ok) {
      throw new Error(result && (result.detail || result.error) || "HTTP " + response.status);
    }
    if (!result || result.ok !== true || result.removed !== true) {
      throw new Error(result && (result.detail || result.error) || "not-confirmed");
    }
    return result;
  };
  var writeClipboardText = async (text, writeClipboard) => {
    if (typeof writeClipboard === "function") return writeClipboard(text);
    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(text);
      return true;
    }
    return false;
  };
  var GIT_BRANCH_ROUTE = "/dsh-workspace-plus/git-branch";
  var GitBranchRouteUnavailable = class extends Error {
    constructor(detail) {
      super(detail);
      this.name = "GitBranchRouteUnavailable";
    }
  };
  var requestGitBranches = async (paths) => {
    let response;
    try {
      response = await fetch(GIT_BRANCH_ROUTE, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ paths })
      });
    } catch (reason) {
      throw new Error("git-branch request failed: " + messageOf(reason));
    }
    if (response.status === 404 || response.status === 405) {
      throw new GitBranchRouteUnavailable("git-branch route missing (HTTP " + response.status + ")");
    }
    const payload = await response.json().catch(() => null);
    if (!payload || typeof payload !== "object") {
      throw new GitBranchRouteUnavailable("git-branch route answered non-JSON (HTTP " + response.status + ")");
    }
    if (!response.ok || payload.ok !== true) {
      throw new Error("git-branch request failed (HTTP " + response.status + ")");
    }
    const branches = payload.branches;
    return branches && typeof branches === "object" ? branches : {};
  };
  var FILE_MANAGER_APP_IDS = ["finder", "explorer", "filemanager"];
  var openLegacyWorkspacePath = async (path) => {
    const response = await fetch("/api/session/openWorkspacePath", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ type: "client-request", rpcId: crypto.randomUUID(), method: "session/openWorkspacePath", payload: { args: { request: { path } } } })
    });
    if (!response.ok) throw new Error("Open directory failed (HTTP " + response.status + ")");
    const envelope = await response.json();
    const result = envelope.result;
    if (!result || result.ok !== true || !result.value || result.value.opened !== true) {
      throw new Error(result && result.error ? (typeof result.error === "object" ? result.error.message : result.error) || messageOf(result.error) : "Open directory was not confirmed");
    }
  };
  var openSessionDirectory = async (path) => {
    const appsResponse = await fetch("/open-in-app/apps", { method: "GET" });
    if (appsResponse.status === 404 || appsResponse.status === 405) {
      return openLegacyWorkspacePath(path);
    }
    const appsPayload = await appsResponse.json().catch(() => null);
    if (!appsPayload || !Array.isArray(appsPayload.apps)) {
      return openLegacyWorkspacePath(path);
    }
    if (!appsResponse.ok) {
      throw new Error("Open directory failed (HTTP " + appsResponse.status + ")");
    }
    const available = new Set(appsPayload.apps.filter((id) => typeof id === "string"));
    const fileManager = FILE_MANAGER_APP_IDS.find((id) => available.has(id));
    if (!fileManager) {
      throw new Error("No system file manager available");
    }
    const openResponse = await fetch("/open-in-app/open", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ app: fileManager, path })
    });
    const openPayload = await openResponse.json().catch(() => null);
    if (!openResponse.ok || openPayload?.ok !== true) {
      throw new Error(openPayload && (openPayload.message || openPayload.code) || "Open directory failed (HTTP " + openResponse.status + ")");
    }
  };
  var TITLE_SOURCES_ROUTE = "/dsh-workspace-plus/title-sources";
  var requestTitleSources = async (sessionIds) => {
    const response = await fetch(TITLE_SOURCES_ROUTE, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ sessionIds })
    });
    if (response.status === 404 || response.status === 405) return null;
    if (!response.ok) throw new Error("title-source request failed (HTTP " + response.status + ")");
    const payload = await response.json().catch(() => null);
    if (!payload || payload.ok !== true || !payload.sources || typeof payload.sources !== "object") {
      throw new Error("title-source request answered an unexpected body");
    }
    return payload.sources;
  };

  // src/client/core/title-source.ts
  var titleTextOf = (row) => {
    if (!row) return "";
    return String(row.displayTitle || row.title || "");
  };
  var needsTitleSource = (row) => titleTextOf(row).includes("/");
  var userTitleIdsOf = (remembered, rows) => {
    const ids = /* @__PURE__ */ new Set();
    const map = remembered || {};
    for (const row of rows) {
      if (!row || typeof row.id !== "string" || row.id === "") continue;
      const title = titleTextOf(row);
      if (title !== "" && map[row.id] === title) ids.add(row.id);
    }
    return ids;
  };
  var pendingTitleSourceIds = (known, rows) => {
    const ids = [];
    const seen = /* @__PURE__ */ new Set();
    for (const row of rows) {
      if (!row || typeof row.id !== "string" || row.id === "" || seen.has(row.id)) continue;
      seen.add(row.id);
      if (!needsTitleSource(row)) continue;
      const answer = known ? known.get(row.id) : void 0;
      if (answer !== void 0 && answer.title === titleTextOf(row)) continue;
      ids.push(row.id);
    }
    return ids;
  };
  var mergeTitleSources = (known, sources, requested, titleOf) => {
    if (!sources || typeof sources !== "object") return false;
    let changed = false;
    for (const id of requested) {
      const raw = sources[id];
      const kind = raw === "user" || raw === "auto" ? raw : "unknown";
      const title = titleOf(id);
      const previous = known.get(id);
      if (previous !== void 0 && previous.title === title && previous.kind === kind) continue;
      known.set(id, { title, kind });
      changed = true;
    }
    return changed;
  };
  var staleTitleIds = (stored, rows) => {
    const live = /* @__PURE__ */ new Set();
    for (const row of rows) if (row && typeof row.id === "string") live.add(row.id);
    return Object.keys(stored || {}).filter((id) => !live.has(id));
  };

  // src/client/core/shortcuts.ts
  var SHORTCUT_IDS = {
    search: "session.search",
    add: "workspace.add",
    newSession: "session.new"
  };
  var isEnabled = (row) => row !== void 0 && row.binding != null && !row.issue && (row.conflicts === void 0 || row.conflicts.length === 0);
  var shortcutBindingOf = (rows, id) => {
    const row = (rows || []).find((candidate) => candidate.id === id);
    return isEnabled(row) ? row.binding : null;
  };
  var shortcutHintOf = (rows, id) => {
    const row = (rows || []).find((candidate) => candidate.id === id);
    if (!isEnabled(row) || row.keys === void 0) return "";
    return row.keys.filter((part) => typeof part === "string" && part !== "").join("");
  };
  var gestureMatches = (binding, gesture) => {
    if (!binding || !gesture) return false;
    if (typeof binding.code !== "string" || binding.code === "") return false;
    if (binding.secondCode !== void 0 && binding.secondCode !== "") return false;
    if (gesture.code !== binding.code) return false;
    const modifiers = binding.modifiers || [];
    const wants = (name) => modifiers.includes(name);
    return wants("meta") === (gesture.metaKey === true) && wants("control") === (gesture.ctrlKey === true) && wants("alt") === (gesture.altKey === true) && wants("shift") === (gesture.shiftKey === true);
  };
  var commandOfGesture = (rows, gesture) => {
    if (!rows) return null;
    for (const key of ["search", "add", "newSession"]) {
      if (gestureMatches(shortcutBindingOf(rows, SHORTCUT_IDS[key]), gesture)) return key;
    }
    return null;
  };

  // src/client/shortcut-dispatch.ts
  var DEFAULT_MODAL_SELECTOR = '[role="dialog"][aria-modal="true"], [role="menu"]';
  var DEFAULT_ALLOWED_MODALS = ["sidebar"];
  var EDITABLE_SELECTOR = 'input, textarea, select, [contenteditable="true"], [contenteditable=""]';
  var regionOf = (element) => {
    if (element === null) return "page";
    if (element.closest(".xterm") !== null) return "terminal";
    if (element.closest(EDITABLE_SELECTOR) !== null) return "editable";
    return "page";
  };
  function installShortcutDispatch(readCatalog, actions, options = {}) {
    const modalSelector = options.modalSelector || DEFAULT_MODAL_SELECTOR;
    const allowedModals = options.allowedModals || DEFAULT_ALLOWED_MODALS;
    const modalBlocked = () => {
      const modals = document.querySelectorAll(modalSelector);
      const top = modals[modals.length - 1];
      return top !== void 0 && !allowedModals.includes(top.dataset.shortcutModal ?? "other");
    };
    const blocked = () => {
      const active = document.activeElement;
      if (regionOf(active instanceof Element ? active : null) === "terminal") return true;
      return modalBlocked();
    };
    const onKey = (event) => {
      if (event.defaultPrevented || event.isComposing || event.repeat) return;
      if (event.key === "Dead" || event.getModifierState("AltGraph")) return;
      const path = typeof event.composedPath === "function" ? event.composedPath() : [];
      const target = path.find((value) => value instanceof Element) || document.activeElement;
      if (regionOf(target instanceof Element ? target : null) === "terminal") return;
      const command = commandOfGesture(readCatalog(), {
        code: event.code,
        metaKey: event.metaKey,
        ctrlKey: event.ctrlKey,
        altKey: event.altKey,
        shiftKey: event.shiftKey
      });
      if (command === null) return;
      const handler = actions[command];
      if (typeof handler !== "function") return;
      event.preventDefault();
      event.stopPropagation();
      if (modalBlocked()) return;
      handler();
    };
    window.addEventListener("keydown", onKey, true);
    const keyboard = window.dshDesktop?.keyboard;
    let disposeNative = null;
    if (keyboard !== void 0 && typeof keyboard.subscribe === "function") {
      disposeNative = keyboard.subscribe((input) => {
        if (!input || input.kind !== "keyboard" || input.repeat === true) return;
        if (typeof input.code !== "string" || input.secondCode !== void 0) return;
        if (options.readRevision !== void 0 && input.revision !== void 0) {
          const revision = options.readRevision();
          if (revision !== void 0 && input.revision !== revision) return;
        }
        if (blocked()) return;
        const command = commandOfGesture(readCatalog(), {
          code: input.code,
          metaKey: input.meta === true,
          ctrlKey: input.control === true,
          altKey: input.alt === true,
          shiftKey: input.shift === true
        });
        if (command !== "search" && command !== "add") return;
        const handler = actions[command];
        if (typeof handler === "function") handler();
      });
    }
    return () => {
      window.removeEventListener("keydown", onKey, true);
      if (typeof disposeNative === "function") disposeNative();
    };
  }

  // src/client/store.ts
  var createViewStore = () => storeKit.defineStore({
    init: () => ({ folders: [], workspaceGroups: [], workspaceGroupById: {}, sessionSectionById: {}, expanded: {}, sessionsExpanded: {}, sessionGroups: {}, prefs: { showTabs: true, newTabOnClick: true, statusDots: true, compactChains: true, viewMode: "projects", timeDirection: "latest", sortOrder: "manual", archivedFilter: "hide", density: "comfortable", badges: true, autoColor: false, sessionLimit: 5 }, styling: {}, pinned: [], pinnedWorkspaces: [], workspaceArchived: {}, sessionLimits: {}, titles: {}, userTitles: {} }),
    // NOTE: hydration REPLACES the state with the persisted whole value —
    // init defaults never merge. Every action must tolerate a missing key
    // (states persisted by older plugin versions lack sessionGroups), and
    // every selector read takes a fallback.
    persist: "dsh.betterWorkspace.view.v1",
    actions: {
      setExpanded: (d, key, value) => {
        if (!d.expanded) d.expanded = {};
        d.expanded[key] = value;
      },
      setSessionsExpanded: (d, key, value) => {
        if (!d.sessionsExpanded) d.sessionsExpanded = {};
        d.sessionsExpanded[key] = value;
      },
      setSessionGroupExpanded: (d, key, value) => {
        if (!d.sessionGroups) d.sessionGroups = {};
        d.sessionGroups[key] = value;
      },
      setPref: (d, key, value) => {
        if (!d.prefs) d.prefs = {};
        d.prefs[key] = value;
      },
      // Title memory: written once per changed title, read when the list comes
      // back without a title (a cold row after a restart).
      rememberTitle: (d, sessionId, title) => {
        if (!d.titles) d.titles = {};
        d.titles[sessionId] = title;
      },
      // User ownership of a title. Recorded by the plugin's own rename path; the
      // host route covers renames made anywhere else.
      rememberUserTitle: (d, sessionId, title) => {
        if (!d.userTitles) d.userTitles = {};
        d.userTitles[sessionId] = title;
      },
      // Drop the memory of Sessions that no longer exist, so a long-lived profile
      // does not carry a title for every Session ever created.
      forgetTitles: (d, sessionIds) => {
        for (const id of sessionIds) {
          if (d.titles) delete d.titles[id];
          if (d.userTitles) delete d.userTitles[id];
        }
      },
      setStyling: (d, key, value) => {
        if (!d.styling) d.styling = {};
        if (value === null) delete d.styling[key];
        else d.styling[key] = value;
      },
      createWorkspaceGroup: (d, id, name, workspaceId) => {
        if (!Array.isArray(d.workspaceGroups)) d.workspaceGroups = [];
        if (d.workspaceGroups.some((group) => group.id === id)) return;
        d.workspaceGroups.push({ id, name });
        if (workspaceId) {
          if (!d.workspaceGroupById) d.workspaceGroupById = {};
          d.workspaceGroupById[workspaceId] = id;
        }
      },
      assignWorkspaceGroup: (d, workspaceId, groupId) => {
        if (groupId && !(d.workspaceGroups || []).some((group) => group.id === groupId)) return;
        if (!d.workspaceGroupById) d.workspaceGroupById = {};
        if (groupId) d.workspaceGroupById[workspaceId] = groupId;
        else delete d.workspaceGroupById[workspaceId];
      },
      assignSessionSection: (d, sessionId, groupId) => {
        if (groupId && !(d.workspaceGroups || []).some((group) => group.id === groupId)) return;
        if (!d.sessionSectionById) d.sessionSectionById = {};
        if (groupId === null) delete d.sessionSectionById[sessionId];
        else d.sessionSectionById[sessionId] = groupId;
      },
      renameWorkspaceGroup: (d, id, name) => {
        const group = (d.workspaceGroups || []).find((group2) => group2.id === id);
        if (group) group.name = name;
      },
      deleteWorkspaceGroup: (d, id) => {
        d.workspaceGroups = (d.workspaceGroups || []).filter((group) => group.id !== id);
        for (const [workspaceId, groupId] of Object.entries(d.workspaceGroupById || {})) {
          if (groupId === id) delete d.workspaceGroupById[workspaceId];
        }
        for (const [sessionId, groupId] of Object.entries(d.sessionSectionById || {})) {
          if (groupId === id) delete d.sessionSectionById[sessionId];
        }
        if (d.expanded) delete d.expanded["workspace-group:" + id];
      },
      setViewMode: (d, mode) => {
        if (!d.prefs) d.prefs = {};
        d.prefs.viewMode = VIEW_MODES.includes(mode) ? mode : "projects";
      },
      setTimeDirection: (d, dir) => {
        if (!d.prefs) d.prefs = {};
        d.prefs.timeDirection = dir === "oldest" ? "oldest" : "latest";
      },
      setSortOrder: (d, order) => {
        if (!d.prefs) d.prefs = {};
        d.prefs.sortOrder = order === "latest" ? "latest" : "manual";
      },
      setArchivedFilter: (d, filter) => {
        if (!d.prefs) d.prefs = {};
        d.prefs.archivedFilter = ARCHIVED_FILTERS.includes(filter) ? filter : "hide";
      },
      // Pin order IS the visual order: most recent unshift first. Removing
      // keeps the rest of the order intact. Session ids are stable host ids.
      togglePin: (d, id) => {
        if (!Array.isArray(d.pinned)) d.pinned = [];
        const key = String(id);
        if (d.pinned.includes(key)) d.pinned = d.pinned.filter((p) => p !== key);
        else d.pinned = [key].concat(d.pinned);
      },
      // Workspace pins: same ordering rule as session pins (newest first).
      // The pinned rows leave the folder tree and render in their own section.
      toggleWorkspacePin: (d, id) => {
        if (!Array.isArray(d.pinnedWorkspaces)) d.pinnedWorkspaces = [];
        const key = String(id);
        if (d.pinnedWorkspaces.includes(key)) d.pinnedWorkspaces = d.pinnedWorkspaces.filter((p) => p !== key);
        else d.pinnedWorkspaces = [key].concat(d.pinnedWorkspaces);
      },
      // One workspace's archive-filter override; null clears it back to the
      // global filter. Values outside the vocabulary are ignored.
      setWorkspaceArchived: (d, workspaceId, filter) => {
        if (!d.workspaceArchived) d.workspaceArchived = {};
        if (filter === null || !ARCHIVED_FILTERS.includes(filter)) delete d.workspaceArchived[workspaceId];
        else d.workspaceArchived[workspaceId] = filter;
      },
      // How many sessions this workspace shows before "load more". The stored
      // number survives collapsing the workspace, which is the point: reopening
      // a long list must not throw the user back to the first five rows.
      setSessionLimit: (d, workspaceId, limit) => {
        if (!d.sessionLimits) d.sessionLimits = {};
        const value = Math.max(0, Math.trunc(Number(limit) || 0));
        if (value === 0) delete d.sessionLimits[workspaceId];
        else d.sessionLimits[workspaceId] = value;
      },
      // Changing the global tier resets the per-workspace growth: leaving stale
      // budgets behind would make the settings value disagree with what rows
      // actually show (a workspace grown to 20 would ignore a switch back to 5).
      setSessionLimitPref: (d, limit) => {
        if (!d.prefs) d.prefs = {};
        const value = Math.max(0, Math.trunc(Number(limit) || 0));
        d.prefs.sessionLimit = value;
        d.sessionLimits = {};
      },
      // Drop every per-workspace entry for a workspace that no longer exists:
      // the three maps are keyed by id and would otherwise grow forever.
      forgetWorkspace: (d, workspaceId) => {
        const id = String(workspaceId);
        if (Array.isArray(d.pinnedWorkspaces)) d.pinnedWorkspaces = d.pinnedWorkspaces.filter((pin) => pin !== id);
        if (d.workspaceArchived) delete d.workspaceArchived[id];
        if (d.sessionLimits) delete d.sessionLimits[id];
      },
      addFolder: (d, path) => {
        if (!Array.isArray(d.folders)) d.folders = [];
        const p = normPath(path);
        if (p !== "" && !d.folders.includes(p)) d.folders.push(p);
      },
      removeFolder: (d, path) => {
        if (!Array.isArray(d.folders)) d.folders = [];
        d.folders = d.folders.filter((f) => f !== path);
      },
      renameFolder: (d, oldPath, newPath) => {
        if (!Array.isArray(d.folders)) d.folders = [];
        const oo = oldPath + "/";
        const nn = newPath + "/";
        const next = d.folders.map((f) => f === oldPath ? newPath : f.startsWith(oo) ? nn + f.slice(oo.length) : f);
        d.folders = Array.from(new Set(next));
      }
    }
  });

  // src/client/icons.ts
  var iconCache = /* @__PURE__ */ new Map();
  var ICON_SIZE_SUFFIX = /^(.*?)(\d+)$/;
  var ICON_WEIGHT_SUFFIX = /^(.*?)(Regular|Medium)$/;
  var iconExport = (key) => {
    if (!Object.prototype.hasOwnProperty.call(ui, key)) return null;
    const C = ui[key];
    if (typeof C === "function") return C;
    return C !== null && typeof C === "object" && C.$$typeof !== void 0 ? C : null;
  };
  var resolveIcon = (name) => {
    const key = String(name == null ? "" : name);
    if (key === "") return null;
    if (iconCache.has(key)) return iconCache.get(key);
    let C = iconExport(key);
    const sized = ICON_SIZE_SUFFIX.exec(key);
    if (!C && sized) C = iconExport(sized[1] + "Regular") || iconExport(sized[1] + "Medium");
    const weighted = ICON_WEIGHT_SUFFIX.exec(key);
    if (!C && weighted) C = iconExport(weighted[1] + "16") || iconExport(weighted[1] + "14") || iconExport(weighted[1]);
    if (!C) {
      const base = sized ? sized[1] : weighted ? weighted[1] : key;
      for (const k of Object.keys(ui).filter((k2) => k2.indexOf(base) === 0 && k2.length > base.length).sort((a, b) => a.length - b.length)) {
        C = iconExport(k);
        if (C) break;
      }
    }
    if (!C && typeof console !== "undefined" && console.warn) {
      console.warn("[workspace-plus] primitives icon unavailable: " + key);
    }
    iconCache.set(key, C || null);
    return C || null;
  };
  var icon = (name, size) => {
    const C = resolveIcon(name);
    return C ? E(C, { size: size || 16 }) : null;
  };
  var PinIcon16 = ({ size = 14, className }) => E(
    "svg",
    {
      width: size,
      height: size,
      className: className || void 0,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      focusable: "false"
    },
    E("path", { d: "M12 17v5" }),
    E("path", { d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" })
  );
  var lucideSvg = (size, className, children) => E("svg", {
    width: size,
    height: size,
    className: className || void 0,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    focusable: "false"
  }, ...children);
  var ListTreeIcon16 = ({ size = 14, className }) => lucideSvg(size, className, [
    E("path", { d: "M8 5h13" }),
    E("path", { d: "M13 12h8" }),
    E("path", { d: "M13 19h8" }),
    E("path", { d: "M3 10a2 2 0 0 0 2 2h3" }),
    E("path", { d: "M3 5v12a2 2 0 0 0 2 2h3" })
  ]);
  var ListIcon16 = ({ size = 14, className }) => lucideSvg(size, className, [
    E("path", { key: "lines", d: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" })
  ]);
  var PlusIcon16 = ({ size = 14, className }) => lucideSvg(size, className, [
    E("path", { d: "M12 5v14" }),
    E("path", { d: "M5 12h14" })
  ]);
  var ChevronDownIcon16 = ({ size = 12, className }) => lucideSvg(size, className, [
    E("path", { d: "m6 9 6 6 6-6" })
  ]);
  var CheckIcon16 = ({ size = 13, className }) => lucideSvg(size, className, [
    E("path", { d: "M20 6 9 17l-5-5" })
  ]);
  var CalendarDaysIcon16 = ({ size = 14, className }) => lucideSvg(size, className, [
    E("path", { d: "M8 2v4" }),
    E("path", { d: "M16 2v4" }),
    E("rect", { width: "18", height: "18", x: "3", y: "4", rx: "2" }),
    E("path", { d: "M3 10h18" }),
    E("path", { d: "M8 14h.01" }),
    E("path", { d: "M12 14h.01" }),
    E("path", { d: "M16 14h.01" }),
    E("path", { d: "M8 18h.01" }),
    E("path", { d: "M12 18h.01" }),
    E("path", { d: "M16 18h.01" })
  ]);

  // src/client/styles.ts
  var CSS_TEXT = [
    ".bw-root{height:100%;display:flex;flex-direction:column;min-height:0;position:relative;color:var(--dsw-alias-label-primary,#e6e6e6);container-type:inline-size}",
    ".bw-header{display:flex;align-items:center;gap:2px;padding:10px 10px 4px;flex:none}",
    ".bw-header-title{flex:1;font-size:12px;font-weight:600;letter-spacing:.02em;color:var(--dsw-alias-label-secondary,#b8b8b8);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".bw-icon-btn{flex:none;width:24px;height:24px;border:none;background:transparent;border-radius:6px;display:grid;place-items:center;color:var(--dsw-alias-label-secondary,#b8b8b8);cursor:pointer;padding:0}",
    ".bw-icon-btn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.15));color:var(--dsw-alias-label-primary,#e6e6e6)}",
    ".bw-input{width:100%;box-sizing:border-box;height:26px;background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.1));border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:6px;color:inherit;padding:0 8px;font-size:12px;outline:none;font-family:inherit}",
    ".bw-input:focus{border-color:var(--dsw-alias-brand-primary,#5b8def)}",
    ".bw-input::placeholder{color:var(--dsw-alias-label-quaternary,#8a8a8a)}",
    // Status chips: a fixed row under the header, one chip per state that holds a
    // session. Chips only narrow the tree; they never reorder it.
    ".bw-filter-bar{flex:none;display:flex;flex-wrap:wrap;gap:4px;padding:2px 10px 4px}",
    ".bw-filter-chip{display:inline-flex;align-items:center;gap:4px;height:20px;padding:0 7px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:999px;background:transparent;color:var(--dsw-alias-label-tertiary,#9a9a9a);font:inherit;font-size:11px;line-height:18px;cursor:pointer;white-space:nowrap}",
    ".bw-filter-chip:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.14));color:var(--dsw-alias-label-primary,#e6e6e6)}",
    ".bw-filter-chip-on{background:var(--dsw-specific-sidebar-nav-item-active,rgba(91,141,239,.16));border-color:var(--dsw-alias-brand-primary,#5b8def);color:var(--dsw-alias-label-primary,#e6e6e6)}",
    ".bw-filter-dot{flex:none;width:6px;height:6px;border-radius:50%}",
    ".bw-filter-mark{flex:none;font-size:9.5px;line-height:14px;padding:0 4px;border-radius:4px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.3));color:var(--dsw-alias-label-quaternary,#8a8a8a)}",
    ".bw-filter-count{font-variant-numeric:tabular-nums;opacity:.8}",
    ".bw-tree{flex:1;overflow-y:auto;overflow-x:hidden;padding:2px 6px 12px;min-height:0}",
    ".bw-row{display:flex;align-items:center;gap:6px;min-height:28px;padding:0 6px;border-radius:6px;cursor:pointer;user-select:none;font-size:13px;color:var(--dsw-alias-label-primary,#e6e6e6);position:relative}",
    // Drop marker, copied from the shipped session rows: a 12px striped chevron
    // on the insertion edge plus a 2px rule in the business-primary colour. The
    // previous 2px line read as a row border; this reads as "the row lands here".
    '.bw-drop-before::before,.bw-drop-after::after{content:"";position:absolute;z-index:1;left:0;right:4px;height:12px;background:linear-gradient(55deg,transparent calc(50% - 1px),var(--dsw-alias-state-business-primary,var(--dsw-alias-brand-primary,#5b8def)) calc(50% - 1px) calc(50% + 1px),transparent calc(50% + 1px)) 0 0/5px 7px no-repeat,linear-gradient(125deg,transparent calc(50% - 1px),var(--dsw-alias-state-business-primary,var(--dsw-alias-brand-primary,#5b8def)) calc(50% - 1px) calc(50% + 1px),transparent calc(50% + 1px)) 0 5px/5px 7px no-repeat,linear-gradient(var(--dsw-alias-state-business-primary,var(--dsw-alias-brand-primary,#5b8def)) 0 0) 4px 5px/calc(100% - 4px) 2px no-repeat;pointer-events:none}',
    ".bw-drop-before::before{top:-7px}",
    ".bw-drop-after::after{bottom:-7px}",
    ".bw-drop-into{outline:1.5px dashed var(--dsw-alias-brand-primary,#5b8def);outline-offset:-1.5px}",
    ".bw-row:hover{background:var(--dsw-specific-sidebar-nav-item-hover,var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.12)))}",
    ".bw-row:hover{background:color-mix(in srgb,var(--dsw-specific-sidebar-nav-item-hover,rgba(127,127,127,.14)) 50%,transparent)}",
    ".bw-row-current{background:var(--dsw-specific-sidebar-nav-item-active,rgba(91,141,239,.15))}",
    ".bw-row-current{background:color-mix(in srgb,var(--dsw-specific-sidebar-nav-item-active,rgba(91,141,239,.16)) 40%,transparent)}",
    ".bw-row-icon{flex:none;display:grid;place-items:center;color:var(--dsw-alias-label-tertiary,#9a9a9a)}",
    ".bw-chevron{flex:none;display:grid;place-items:center;color:var(--dsw-alias-label-tertiary,#9a9a9a);transition:transform .15s ease}",
    ".bw-chevron-open{transform:rotate(90deg)}",
    ".bw-row-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".bw-row-count{flex:none;font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a)}",
    // Collapsed-container state totals ("2 等待 · 1 完成"): the readable form of
    // the breathing glow. Segments keep the dot colours; the separator is CSS so
    // the DOM stays one span per state.
    ".bw-count-pill{flex:0 1 auto;min-width:0;display:inline-flex;align-items:center;font-size:10.5px;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden}",
    ".bw-count-pill .bw-count-seg{overflow:hidden;text-overflow:ellipsis}",
    '.bw-count-pill .bw-count-seg + .bw-count-seg::before{content:" \xB7 ";color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
    ".bw-row-time{flex:none;font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a)}",
    ".bw-schedule-badge{flex:none;display:inline-flex;align-items:center;color:var(--dsw-alias-label-tertiary,#9a9a9a);margin:0 6px}",
    ".bw-row-actions{flex:none;display:none;align-items:center;gap:2px}",
    ".bw-row:hover .bw-row-actions{display:flex}",
    // Official child seats (DSH 0.2.2): the wrappers only, occupants style themselves.
    ".bw-row-slot{display:inline-flex;align-items:center;gap:2px}",
    ".bw-row-trailing{flex:none;display:inline-flex;align-items:center;gap:2px;margin-left:4px}",
    ".bw-row:hover .bw-row-trailing{display:none}",
    ".bw-row:hover .bw-row-time,.bw-row:hover .bw-row-count,.bw-row:hover .bw-count-pill,.bw-row:hover .bw-schedule-badge{display:none}",
    // Session-row hover bubble (ui/tooltip.js). Metrics and tokens mirror the
    // host primitives bubble; placement is the bubble's own top-left corner, set
    // beside the row like the Codex hover card — no translate to undo it.
    ".bw-tip{display:inline-flex;align-items:center;gap:8px;position:fixed;z-index:100;width:max-content;max-width:50vw;padding:3px 7px;border-radius:var(--dsw-radius-sm,6px);background:var(--dsw-alias-tooltip-bg,rgba(24,24,28,.95));color:var(--dsw-static-neutral-bluish-00,#fff);font-size:13px;line-height:20px;white-space:pre-line;overflow-wrap:break-word;pointer-events:none;animation:bw-tip-in 150ms var(--ds-ease-in-out,ease)}",
    // Rich hover card (rows.ts SessionHoverCard): the shipped hover card's
    // metrics and tokens — fixed 244px column, 12/16 padding, lv3 shadow, 8px
    // row gap — plus the plugin's own branch/tag lines. Placement stays the
    // plugin's (beside the row), only the surface adopts the shipped look.
    ".bw-tip.bw-tip-card{display:flex;flex-direction:column;align-items:stretch;gap:8px;box-sizing:border-box;width:244px;max-width:244px;padding:12px 16px;border-radius:var(--dsw-radius-lg,8px);background:var(--dsw-alias-hovercard-bg,rgba(36,36,40,.98));color:var(--dsw-alias-hovercard-label-primary,#eee);box-shadow:var(--dsw-shadow-lv3,0 12px 32px rgba(0,0,0,.45));font-size:12px;line-height:16px;white-space:normal;pointer-events:none}",
    ".bw-tip-card .bw-tip-title{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:14px;line-height:20px;color:var(--dsw-alias-hovercard-label-primary,#f0f0f0);overflow-wrap:anywhere}",
    ".bw-tip-card .bw-tip-title-text{min-width:0}",
    ".bw-tip-card .bw-tip-tag{flex:none;margin-left:auto;max-width:96px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;line-height:14px;padding:1px 5px;border-radius:4px;background:rgba(127,127,127,.22);color:var(--dsw-alias-hovercard-label-secondary,#b4b4b4)}",
    ".bw-tip-card .bw-tip-path{font-size:12px;line-height:16px;color:var(--dsw-alias-hovercard-label-secondary,#a8a8a8);word-break:break-all}",
    ".bw-tip-card .bw-tip-time{font-size:12px;line-height:16px;color:var(--dsw-alias-hovercard-label-secondary,#a8a8a8)}",
    ".bw-tip-card .bw-tip-time-sep,.bw-tip-card .bw-tip-abs{opacity:.75}",
    ".bw-tip-card .bw-tip-branch{display:flex;align-items:center;gap:6px;font-size:12px;line-height:16px;color:var(--dsw-alias-hovercard-label-tertiary,#8f8f8f)}",
    ".bw-tip-card .bw-tip-branch svg{flex:none;opacity:.9}",
    ".bw-tip-card .bw-tip-branch-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".bw-tip-card .bw-tip-status{display:flex;align-items:center;gap:8px;font-size:12px;line-height:20px;color:var(--dsw-alias-hovercard-label-tertiary,#8f8f8f)}",
    ".bw-tip-card .bw-tip-dot{flex:none;width:6px;height:6px;border-radius:50%}",
    ".bw-tip-card .bw-tip-archived{color:var(--dsw-alias-hovercard-label-secondary,#a8a8a8)}",
    ".bw-tip-card .bw-tip-archived svg{flex:none;margin:0 -3px}",
    "@keyframes bw-tip-in{from{opacity:0}}",
    "@media (prefers-reduced-motion:reduce){.bw-tip{animation:none}}",
    // Floating search overlay (ui/search-overlay.ts): one dark card centred in
    // the viewport, matching the shell's menu surfaces.
    ".bw-search-overlay{position:fixed;inset:0;z-index:130;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box}",
    // Solid surface, matching the shell's own modal panels: no backdrop blur on a
    // full-width floating card, whose per-hover recomposition was the other half
    // of the pointer-tracking jank (row tints repaint the whole filtered layer).
    ".bw-search-panel{position:relative;width:min(640px,100%);max-height:min(70vh,600px);display:flex;flex-direction:column;background:var(--dsw-specific-menu,var(--dsw-alias-bg-overlay,rgba(28,28,32,.94)));border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.3));border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,.45);overflow:hidden}",
    ".bw-search-field{flex:none;display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.2));color:var(--dsw-alias-label-tertiary,#9a9a9a)}",
    ".bw-search-input{flex:1;min-width:0;height:22px;background:transparent;border:none;outline:none;color:var(--dsw-alias-label-primary,#e6e6e6);font-size:13px;font-family:inherit}",
    ".bw-search-input::placeholder{color:var(--dsw-alias-label-quaternary,#8a8a8a)}",
    // Content switch: one compact pill in the field row. The track/thumb are the
    // only animated parts; result rows keep transition:none (hover stays instant).
    ".bw-search-scope{flex:none;display:inline-flex;align-items:center;gap:6px;height:22px;padding:0 6px 0 8px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.28));border-radius:11px;background:transparent;color:var(--dsw-alias-label-tertiary,#9a9a9a);font-family:inherit;font-size:11px;line-height:1;cursor:pointer}",
    ".bw-search-scope:hover{border-color:var(--dsw-alias-border-l2,rgba(127,127,127,.45));color:var(--dsw-alias-label-secondary,#bdbdbd)}",
    ".bw-search-scope-on{border-color:var(--dsw-alias-brand-primary,#5b8def);color:var(--dsw-alias-label-primary,#e6e6e6)}",
    ".bw-search-scope:disabled{opacity:.5;cursor:default}",
    ".bw-search-scope-track{position:relative;flex:none;width:22px;height:12px;border-radius:6px;background:var(--dsw-alias-border-l3,rgba(127,127,127,.3));transition:background 120ms ease}",
    ".bw-search-scope-thumb{position:absolute;top:2px;left:2px;width:8px;height:8px;border-radius:50%;background:var(--dsw-alias-label-primary-foreground,#fff);transition:transform 120ms ease}",
    ".bw-search-scope-on .bw-search-scope-track{background:var(--dsw-alias-brand-primary,#5b8def)}",
    ".bw-search-scope-on .bw-search-scope-thumb{transform:translateX(10px)}",
    ".bw-search-list{flex:1;min-height:0;overflow-y:auto;padding:6px 8px 8px}",
    ".bw-search-section{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 6px 2px;font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a)}",
    ".bw-search-status{font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".bw-search-empty{padding:18px 10px;text-align:center;font-size:12px;color:var(--dsw-alias-label-quaternary,#8a8a8a)}",
    ".bw-search-hint{flex:none;padding:6px 12px 9px;border-top:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.2));font-size:11px;line-height:1.5;color:var(--dsw-alias-label-quaternary,#8a8a8a)}",
    // Hover is a pure CSS highlight: the pointer never drives a React update, so
    // the row under the cursor lights up on the next paint instead of waiting for
    // a continuous-priority render (which made fast mouse moves feel laggy).
    // While the pointer is inside the list it owns the highlight; the keyboard
    // active row keeps its tint only when the pointer is elsewhere.
    ".bw-search-row{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;padding:7px 8px;border:none;background:transparent;border-radius:8px;text-align:left;cursor:pointer;color:var(--dsw-alias-label-primary,#e6e6e6);font-family:inherit;transition:none}",
    ".bw-search-row-active{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.16))}",
    ".bw-search-list:hover .bw-search-row-active{background:transparent}",
    ".bw-search-list .bw-search-row:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.16))}",
    // After arrow-key navigation the keyboard tint wins over the pointer until the
    // pointer moves again (the component drops the -keys class on mousemove).
    ".bw-search-list-keys:hover .bw-search-row-active{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.16))}",
    ".bw-search-list-keys .bw-search-row:hover{background:transparent}",
    ".bw-search-row-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}",
    ".bw-search-row-title{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".bw-search-row-snippet{font-size:11.5px;color:var(--dsw-alias-label-tertiary,#9a9a9a);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".bw-search-row-ws{flex:none;max-width:120px;font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".bw-search-row-archived,.bw-search-group-archived .bw-search-group-head{opacity:.68}",
    ".bw-search-archived-badge{flex:none;padding:1px 5px;border-radius:4px;font-size:10px;background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.16));color:var(--dsw-alias-label-tertiary,#9a9a9a)}",
    ".bw-search-unarchive{flex:none;padding:2px 7px;border-radius:5px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.3));background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.12));color:var(--dsw-alias-label-primary,#e6e6e6);font-size:11px;cursor:pointer;line-height:1.3}",
    ".bw-search-unarchive:hover{border-color:var(--dsw-alias-brand-primary,#5b8def);color:var(--dsw-alias-brand-primary,#5b8def)}",
    ".bw-search-archived-notice{color:var(--dsw-alias-status-warning,#e6a23c)}",
    ".bw-search-clear{flex:none;width:20px;height:20px;padding:0;border:none;border-radius:50%;background:transparent;color:var(--dsw-alias-label-tertiary,#9a9a9a);font-size:15px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}",
    ".bw-search-clear:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.18));color:var(--dsw-alias-label-primary,#e6e6e6)}",
    ".bw-search-row-current .bw-search-row-title{font-weight:600}",
    ".bw-search-current-badge{flex:none;padding:1px 5px;border-radius:4px;font-size:10px;background:var(--dsw-alias-brand-primary-alpha,rgba(91,141,239,.18));color:var(--dsw-alias-brand-primary,#5b8def)}",
    ".bw-search-status-dot{flex:none;width:6px;height:6px;border-radius:50%}",
    ".bw-search-status-ongoing{background:#f59e0b}",
    ".bw-search-status-warning{background:#eab308}",
    ".bw-search-status-failed{background:#ef4444}",
    ".bw-search-status-done{background:#22c55e}",
    ".bw-search-tabs{flex:none;display:flex;align-items:center;gap:4px;padding:6px 12px;border-bottom:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.18));overflow-x:auto}",
    ".bw-search-tab{flex:none;padding:3px 9px;border:none;border-radius:6px;background:transparent;color:var(--dsw-alias-label-tertiary,#9a9a9a);font-size:12px;font-family:inherit;cursor:pointer;line-height:1.4}",
    ".bw-search-tab:hover{color:var(--dsw-alias-label-primary,#e6e6e6);background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.12))}",
    ".bw-search-tab-active{background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.2));color:var(--dsw-alias-label-primary,#e6e6e6);font-weight:500}",
    ".bw-search-keys{flex:none;margin-left:auto;display:inline-flex;align-items:center;gap:3px}",
    ".bw-search-key{display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;padding:0 5px;border-radius:4px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.26));background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.12));color:var(--dsw-alias-label-tertiary,#9a9a9a);font-size:10.5px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;line-height:1}",
    ".bw-search-foot{flex:none;display:flex;align-items:center;gap:14px;padding:7px 12px;border-top:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.18));font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a)}",
    ".bw-search-foot-item{display:inline-flex;align-items:center;gap:5px}",
    ".bw-search-info-btn{flex:none;width:22px;height:22px;padding:0;border:none;border-radius:6px;background:transparent;color:var(--dsw-alias-label-quaternary,#8a8a8a);cursor:pointer;display:inline-flex;align-items:center;justify-content:center}",
    ".bw-search-info-btn:hover,.bw-search-info-btn-active{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.16));color:var(--dsw-alias-label-primary,#e6e6e6)}",
    ".bw-search-info-tip{flex:none;padding:6px 12px;border-bottom:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.18));background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.1));font-size:11.5px;line-height:1.45;color:var(--dsw-alias-label-secondary,#b8b8b8)}",
    ".bw-search-row-idx{flex:none;min-width:26px;padding:1px 5px;border-radius:6px;background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.14));font-size:10.5px;text-align:center;color:var(--dsw-alias-label-tertiary,#9a9a9a);font-family:ui-monospace,SFMono-Regular,Menlo,monospace}",
    ".bw-dot{flex:none;width:6px;height:6px;border-radius:50%;background:transparent}",
    // The session title repeats what the active tab already says, so hide just that
    // line — the shell's own header layout stays untouched (re-gridding it made the
    // session's chips and utilities disappear). The crumbs line is the only element
    // carrying the title; the status chips and right-hand controls are siblings of it
    // inside the session header and stay where they are.
    //
    // All header overrides below are scoped to "tabs are shown" (the plugin
    // settings page can turn the strip off): with tabs off the shell's header must
    // render exactly as shipped, title line included. tabs-strip.js mirrors the
    // switch into data-bw-tabs-off on <html>.
    'html:not([data-bw-tabs-off]) header[data-window-drag] [class*="_crumbs"]{display:none}',
    // The session chips (agent team / mode / subagents) belong to the view-nav row's
    // right end, not the tab row: they are absolutely parked there so they line up
    // under the right-hand window controls. The nav row paints with z-index:1 while
    // the chips travel inside the title row's stacking context, so lift that row
    // above the nav row: without it the row painted over the chips' lower half and
    // swallowed its clicks (the old "only the top edge clicks" bug).
    "html:not([data-bw-tabs-off]) header[data-window-drag]{position:relative}",
    'html:not([data-bw-tabs-off]) header[data-window-drag] [class*="_titleRow"]{z-index:7}',
    'html:not([data-bw-tabs-off]) header[data-window-drag] [class*="_tabs"]{-webkit-app-region:no-drag;app-region:no-drag}',
    'html:not([data-bw-tabs-off]) header[data-window-drag] [class*="_headerActions"]{position:absolute;left:auto;right:var(--bw-chips-right,12px);top:var(--bw-chips-top,auto);bottom:auto;margin:0;z-index:6;pointer-events:auto;-webkit-app-region:no-drag;app-region:no-drag}',
    // dsh 0.2.2 fades the title row's cluster with a mask-image gradient (the
    // session title fades out under the right-hand controls). The parked chips
    // paint INSIDE that cluster even though their containing block is the header,
    // so the mask's transparent area outside the cluster box erased them: invisible
    // AND unclickable — the exact "agent team / mode / subagents chips are gone"
    // regression. With tabs on the plugin hides the crumbs title itself, so
    // the fade has nothing left to fade: turn the mask off instead of letting it
    // swallow the chips. Older hosts have no mask there, so this is a no-op for
    // them.
    'html:not([data-bw-tabs-off]) header[data-window-drag] [class*="_titleCluster"]{-webkit-mask-image:none;mask-image:none}',
    // The Claude-style theme (dsh-claude-style) parks the Session-header "more"
    // trigger beside the session title with CSS Anchor Positioning: the trigger
    // becomes `position:fixed` anchored to `[data-dsh-header-session-title]` and
    // centers itself with translateY(-50%). With tabs on this plugin hides the
    // title (the active tab carries it), so the anchor has no box: the fixed
    // trigger falls back to its static x/y while still shifting itself up by half
    // its height — the chevron then floats half a row above the header utilities.
    // Keep the trigger in the utilities row instead: it is the shipped position
    // when no title is on screen. Scoped to tabs-on so with the strip off the
    // title is visible again and the theme's beside-title placement works.
    "html:not([data-bw-tabs-off]) header[data-window-drag] [data-dsh-header-session-menu]{position:relative;left:auto;top:auto;margin:0;transform:none}",
    // Session tab strip: compact chips in the conversation header, one per open
    // session. The chip's dot is .bw-state-dot, so the three states stay identical.
    // Session tab strip, modelled on the reference: dot + label chips with a
    // thick active underline, no fill or border, and a quiet close cross.
    //
    // Overflow (browser-like): the row is widened by tabs-strip.ts to the space
    // left of the shell's right-hand cluster (session chips + window utilities),
    // and 52vw is only the fallback before the first measurement. The chips are the
    // first tier —
    // they shrink from their natural width to a readable floor; only past that
    // floor does the row scroll, which is when the edge fades and the chevron
    // appear. The fade is a mask on the scroller itself (not an overlay), so it
    // stays correct on every header background and theme.
    // no-drag on the WHOLE bar: the conversation header is the window's drag region,
    // and a button inside a drag region never receives clicks — the chevron lived
    // outside .bw-tabs, whose own no-drag only covered the chips.
    ".bw-tabbar{display:flex;align-items:center;gap:2px;min-width:0;max-width:52vw;-webkit-app-region:no-drag;app-region:no-drag}",
    // The row sizes to its chips instead of stretching to the whole bar: the "+"
    // then sits right after the last chip (browser-like, left-aligned) rather than
    // being pushed to the far right. It may still shrink when the chips exceed the
    // room, which is what turns on the horizontal scroll below.
    ".bw-tabs{display:flex;align-items:center;gap:2px;flex:0 1 auto;min-width:0;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;overscroll-behavior-x:contain;-webkit-app-region:no-drag;app-region:no-drag}",
    ".bw-tabs::-webkit-scrollbar{display:none}",
    '.bw-tabs[data-bw-fade-right="1"]:not([data-bw-fade-left="1"]){-webkit-mask-image:linear-gradient(to left,transparent,#000 16px);mask-image:linear-gradient(to left,transparent,#000 16px)}',
    '.bw-tabs[data-bw-fade-left="1"]:not([data-bw-fade-right="1"]){-webkit-mask-image:linear-gradient(to right,transparent,#000 16px);mask-image:linear-gradient(to right,transparent,#000 16px)}',
    '.bw-tabs[data-bw-fade-left="1"][data-bw-fade-right="1"]{-webkit-mask-image:linear-gradient(to right,transparent,#000 16px,#000 calc(100% - 16px),transparent);mask-image:linear-gradient(to right,transparent,#000 16px,#000 calc(100% - 16px),transparent)}',
    // A chip sizes to its own title (browser-style): flex-grow off, so a short
    // title stays short, while max-width caps long titles and shrink floors the
    // chip before the row scrolls. Both limits come from the tab settings.
    ".bw-tab{display:flex;align-items:center;gap:6px;flex:0 1 auto;min-width:var(--bw-tab-min,72px);max-width:var(--bw-tab-max,200px);padding:5px 4px 5px 8px;border-radius:6px;color:var(--dsw-alias-label-secondary,#b6b6b6);cursor:pointer;user-select:none}",
    ".bw-tab:hover{background:var(--dsw-alias-bg-layer-3,rgba(127,127,127,.08))}",
    ".bw-tab:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5b8def);outline-offset:-2px}",
    ".bw-tab-active{box-shadow:inset 0 -2px 0 var(--dsw-alias-brand-primary,#5b8def)}",
    ".bw-tab-active .bw-tab-label{color:var(--dsw-alias-brand-primary,#5b8def);font-weight:600}",
    ".bw-tab-dragging{opacity:.45}",
    ".bw-tab-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px;line-height:18px}",
    ".bw-tab-dot{flex:none;width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-label-caption,#8a8a8a);opacity:.55}",
    ".bw-tab-close{flex:none;appearance:none;border:0;background:none;color:inherit;cursor:pointer;font-size:14px;line-height:1;padding:1px 4px 2px;border-radius:4px;opacity:.45}",
    ".bw-tab:hover .bw-tab-close{opacity:1}",
    // Pinned chips carry a pin glyph where the close control would be, and never
    // grow a close control: the pin is the "keep this page" promise.
    ".bw-tab-pin{flex:none;display:grid;place-items:center;color:var(--dsw-alias-label-tertiary,#9a9a9a)}",
    ".bw-tab-close:hover{background:var(--dsw-alias-bg-layer-3,rgba(127,127,127,.16));color:var(--dsw-alias-label-primary,#e6e6e6)}",
    // "New session" at the end of the row: the same quiet 24px hit target as the
    // overflow chevron, but always present (the chevron only appears on overflow).
    // It lives outside .bw-tabs, so it never scrolls away with the chips.
    ".bw-tabs-new{flex:none;display:grid;place-items:center;width:24px;height:24px;padding:0;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-tertiary,#9a9a9a);cursor:pointer}",
    ".bw-tabs-new:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.15));color:var(--dsw-alias-label-primary,#e6e6e6)}",
    ".bw-tabs-new:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5b8def);outline-offset:-2px}",
    // Overflow trigger: the chevron sits at the end of the row (Firefox/Edge's
    // "list all tabs"), so a cut-off chip always has a visible way out.
    ".bw-tabs-more{flex:none;display:grid;place-items:center;width:24px;height:24px;padding:0;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-tertiary,#9a9a9a);cursor:pointer}",
    ".bw-tabs-more:hover,.bw-tabs-more-open{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.15));color:var(--dsw-alias-label-primary,#e6e6e6)}",
    ".bw-tabs-more:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5b8def);outline-offset:-2px}",
    // The overflow list: a fixed panel anchored to the chevron so neither the
    // header's clipping nor the row's scroll position can crop it.
    ".bw-tabs-menu-layer{position:fixed;inset:0;z-index:119;pointer-events:none;-webkit-app-region:no-drag;app-region:no-drag}",
    ".bw-tabs-menu-overlay{position:absolute;inset:0;pointer-events:auto}",
    ".bw-tabs-menu{position:fixed;z-index:120;-webkit-app-region:no-drag;app-region:no-drag;display:flex;flex-direction:column;min-width:232px;max-width:min(360px,calc(100vw - 16px));overflow:hidden;padding:4px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.3));border-radius:8px;background:var(--dsw-specific-menu,var(--dsw-alias-bg-overlay,rgba(28,28,32,.92)));-webkit-backdrop-filter:var(--dsh-any-blur-card-panels,blur(12px) saturate(1.15));backdrop-filter:var(--dsh-any-blur-card-panels,blur(12px) saturate(1.15));box-shadow:0 8px 24px rgba(0,0,0,.35);outline:none;pointer-events:auto}",
    ".bw-tabs-menu-head{flex:none;padding:4px 8px 5px;font-size:11px;line-height:16px;color:var(--dsw-alias-label-quaternary,#8a8a8a);user-select:none}",
    ".bw-tabs-menu-list{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow-y:auto;overscroll-behavior:contain}",
    ".bw-tabs-menu-row{flex:none;display:flex;align-items:center;gap:8px;height:28px;padding:0 4px 0 8px;border-radius:6px;color:var(--dsw-alias-label-primary,#e6e6e6);font-size:12.5px;cursor:pointer;user-select:none}",
    ".bw-tabs-menu-row:hover,.bw-tabs-menu-row-cursor{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.14))}",
    ".bw-tabs-menu-row-active{background:color-mix(in srgb,var(--dsw-alias-brand-primary,#5b8def) 12%,transparent)}",
    ".bw-tabs-menu-row-active .bw-tabs-menu-label{color:var(--dsw-alias-brand-primary,#5b8def);font-weight:600}",
    ".bw-tabs-menu-dot{flex:none;width:6px;height:6px;border-radius:50%;background:transparent}",
    ".bw-tabs-menu-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".bw-tabs-menu-check{flex:none;display:grid;place-items:center;color:var(--dsw-alias-brand-primary,#5b8def)}",
    ".bw-tabs-menu-close{flex:none;width:20px;height:20px;padding:0;border:0;border-radius:4px;background:transparent;color:inherit;font-size:13px;line-height:1;cursor:pointer;opacity:.4}",
    ".bw-tabs-menu-row:hover .bw-tabs-menu-close,.bw-tabs-menu-row-cursor .bw-tabs-menu-close{opacity:1}",
    ".bw-tabs-menu-close:hover{background:var(--dsw-alias-bg-layer-3,rgba(127,127,127,.16));color:var(--dsw-alias-label-primary,#e6e6e6)}",
    ".bw-tabs-menu-hint{flex:none;margin-top:4px;padding:5px 8px 3px;border-top:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.18));font-size:11px;line-height:15px;color:var(--dsw-alias-label-quaternary,#8a8a8a);user-select:none}",
    // The plugin-drawn status dot (all three states): geometry only, the colour is
    // inline (one source of truth with the glow, see rows.js PULSE_COLORS).
    // display:inline-block is load-bearing — the dot sits inside the .bw-pulse
    // span, so it is NOT a grid item of the row icon, and an inline span would
    // ignore width/height (the dot then renders at zero size: invisible).
    ".bw-state-dot{display:inline-block;flex:none;width:6px;height:6px;border-radius:50%}",
    ".bw-session-row{font-size:12.5px;color:var(--dsw-alias-label-secondary,#b8b8b8);min-height:26px}",
    ".bw-sgroup-row{font-size:12.5px;color:var(--dsw-alias-label-tertiary,#9a9a9a);min-height:24px}",
    ".bw-sgroup-row:hover{color:var(--dsw-alias-label-secondary,#b8b8b8)}",
    ".bw-session-row:hover{color:var(--dsw-alias-label-primary,#e6e6e6)}",
    ".bw-empty{padding:28px 12px;text-align:center;font-size:12px;color:var(--dsw-alias-label-dimmed,#7a7a7a)}",
    ".bw-swatch{width:20px;height:20px;border-radius:6px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));cursor:pointer;flex:none;background:transparent;padding:0}",
    ".bw-swatch-active{outline:2px solid var(--dsw-alias-brand-primary,#5b8def);outline-offset:1px}",
    ".bw-color-input{width:36px;height:26px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:6px;background:transparent;cursor:pointer;padding:0}",
    ".bw-seg{display:flex;gap:6px;flex-wrap:wrap}",
    ".bw-seg-btn{height:24px;padding:0 10px;border-radius:6px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));background:transparent;color:var(--dsw-alias-label-secondary,#b8b8b8);font-size:12px;cursor:pointer;font-family:inherit}",
    ".bw-seg-btn:disabled{opacity:.45;cursor:default}",
    ".bw-seg-btn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.12))}",
    ".bw-seg-btn-active{background:var(--dsw-alias-brand-primary,#5b8def);border-color:transparent;color:var(--dsw-alias-brand-text,#fff)}",
    ".bw-seg-btn-active:hover{background:var(--dsw-alias-button-primary-hover,var(--dsw-alias-brand-primary,#5b8def));border-color:transparent}",
    ".bw-icon-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(30px,1fr));gap:4px}",
    ".bw-icon-cell{height:30px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:6px;background:transparent;display:grid;place-items:center;color:var(--dsw-alias-label-secondary,#b8b8b8);cursor:pointer;padding:0}",
    ".bw-icon-cell:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.12));color:var(--dsw-alias-label-primary,#e6e6e6)}",
    ".bw-icon-cell-active{border-color:var(--dsw-alias-brand-primary,#5b8def);color:var(--dsw-alias-label-primary,#e6e6e6);outline:2px solid var(--dsw-alias-brand-primary,#5b8def);outline-offset:-2px}",
    ".bw-icon-none{width:12px;height:2px;background:currentColor;border-radius:1px;opacity:.7}",
    ".bw-rgb-row{display:flex;gap:10px;align-items:center}",
    ".bw-rgb-label{display:flex;align-items:center;gap:4px;font-size:11px;color:var(--dsw-alias-label-tertiary,#9a9a9a)}",
    ".bw-rgb-input{width:52px;height:26px;box-sizing:border-box;background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.1));border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:6px;color:inherit;font-size:12px;padding:0 6px;font-family:inherit}",
    ".bw-ctx-overlay{position:fixed;inset:0;z-index:40}",
    ".bw-ctx-menu{position:fixed;min-width:170px;background:var(--dsw-specific-menu,var(--dsw-alias-bg-overlay,rgba(28,28,32,.72)));-webkit-backdrop-filter:var(--dsh-any-blur-card-panels,blur(12px) saturate(1.15));backdrop-filter:var(--dsh-any-blur-card-panels,blur(12px) saturate(1.15));border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.3));border-radius:8px;padding:4px;box-shadow:0 8px 24px rgba(0,0,0,.35);display:flex;flex-direction:column}",
    ".bw-ctx-item{display:flex;align-items:center;gap:8px;height:28px;padding:0 10px;border:none;background:transparent;color:var(--dsw-alias-label-primary,#e6e6e6);font-size:12.5px;border-radius:6px;cursor:pointer;text-align:left;font-family:inherit}",
    ".bw-ctx-item:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.14))}",
    ".bw-ctx-item:disabled{opacity:.45;cursor:default}",
    ".bw-ctx-heading{padding:6px 10px 4px;font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a)}",
    ".bw-ctx-menu{max-height:calc(100vh - 16px);overflow-y:auto}",
    ".bw-archive-mark{flex:none;display:grid;place-items:center;color:var(--dsw-alias-label-quaternary,#8a8a8a)}",
    ".bw-session-row-archived .bw-row-label{color:var(--dsw-alias-label-tertiary,#9a9a9a)}",
    ".bw-empty .bw-btn{margin-top:10px}",
    ".bw-menu-label{flex:1}",
    ".bw-menu-icon{flex:none;width:14px;height:14px;display:grid;place-items:center;color:inherit}",
    ".bw-menu-pin{color:var(--dsw-alias-brand-primary,#5b8def)}",
    ".bw-workspace-group{display:flex;align-items:center;gap:6px;min-height:32px;margin-top:10px;padding:4px 8px;box-sizing:border-box;border-radius:6px;color:var(--dsw-alias-label-tertiary,#9a9a9a);font-size:12.5px;cursor:pointer}",
    ".bw-workspace-group:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.14))}",
    ".bw-workspace-group .bw-row-label{flex:0 1 auto}",
    ".bw-workspace-group:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5b8def);outline-offset:-2px}",
    ".bw-workspace-group-chevron{display:grid;place-items:center;transition:transform .12s}",
    ".bw-workspace-group-chevron-open{transform:rotate(90deg)}",
    ".bw-ctx-submenu{min-width:200px;max-width:min(280px,calc(100vw - 16px))}",
    ".bw-ctx-submenu .bw-menu-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".bw-menu-shortcut{font-size:11px;color:var(--dsw-alias-label-tertiary,#9a9a9a)}",
    ".bw-notice{position:absolute;bottom:16px;left:8px;right:8px;padding:8px 10px;border-radius:6px;background:var(--dsw-alias-bg-overlay,#222);color:var(--dsw-alias-label-primary,#fff);box-shadow:0 4px 14px rgba(0,0,0,.2);font-size:12px;pointer-events:none;z-index:41}",
    ".bw-confirm-danger{background:var(--dsw-alias-state-error-primary,#d93025)!important;color:#fff!important}",
    ".bw-ctx-danger{color:var(--dsw-alias-state-error-primary,#f85149)}",
    ".bw-ctx-sep{height:1px;background:var(--dsw-alias-border-l1,rgba(127,127,127,.2));margin:4px 6px}",
    ".bw-settings{display:flex;flex-direction:column;gap:6px;max-width:640px}",
    // Settings → Plugins: the body our plugins.bundle.config slot renders on the
    // bundle's page.
    ".bw-plugin-config{display:flex;flex-direction:column;gap:2px;padding:4px 0 8px}",
    ".bw-setting-row{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;font-size:13px;line-height:1.5;color:var(--dsw-alias-label-secondary,#b8b8b8)}",
    ".bw-setting-label{flex:1;min-width:0;font-size:13px;line-height:1.5;color:var(--dsw-alias-label-secondary,#b8b8b8)}",
    ".bw-switch{box-sizing:border-box;position:relative;flex:0 0 auto;width:36px;height:20px;padding:2px;border:0;border-radius:10px;background:var(--dsw-alias-border-l3,rgba(127,127,127,.3));cursor:pointer;transition:background 120ms ease}",
    ".bw-switch:hover{background:var(--dsw-alias-label-dimmed,#7a7a7a)}",
    ".bw-switch-on{background:var(--dsw-alias-brand-primary,#5b8def)}",
    ".bw-switch:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5b8def);outline-offset:2px}",
    ".bw-switch-thumb{display:block;width:16px;height:16px;border-radius:50%;background:var(--dsw-alias-label-primary-foreground,#fff);transition:transform 120ms ease}",
    ".bw-switch-on .bw-switch-thumb{transform:translateX(16px)}",
    ".bw-plugin-body .bw-hint{font-size:12px;color:var(--dsw-alias-label-tertiary,#9a9a9a)}",
    ".bw-rail{display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px 0}",
    ".bw-rail-btn{width:36px;height:36px;border:none;background:transparent;border-radius:8px;display:grid;place-items:center;color:var(--dsw-alias-label-secondary,#b8b8b8);cursor:pointer;padding:0}",
    ".bw-rail-btn:hover{background:var(--dsw-specific-sidebar-nav-item-hover,var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.12)));color:var(--dsw-alias-label-primary,#e6e6e6)}",
    ".bw-modal-body{display:flex;flex-direction:column;gap:10px;min-width:300px;max-width:380px;box-sizing:border-box}",
    ".bw-field{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--dsw-alias-label-secondary,#b8b8b8)}",
    ".bw-hint{font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a);line-height:1.5;white-space:normal;word-break:break-word}",
    ".bw-path-echo{font-size:11px;color:var(--dsw-alias-label-tertiary,#9a9a9a);word-break:break-all;max-width:380px}",
    // Browse-only Hosts get an in-app directory picker: a scrollable crumb
    // trail, one level of folders, and an explicit pick action. It is the
    // fallback for `directoryPicker.pick` being refused; the native chooser
    // remains the first interaction on Hosts that serve it.
    ".bw-browse-body{max-width:440px;gap:8px}",
    ".bw-browse-crumbs{display:flex;align-items:center;gap:2px;overflow-x:auto;white-space:nowrap;padding:1px 0;scrollbar-width:thin}",
    ".bw-browse-crumb-seat{display:inline-flex;align-items:center;gap:2px;flex:none}",
    ".bw-browse-crumb-sep{color:var(--dsw-alias-label-quaternary,#8a8a8a);font-size:11px}",
    ".bw-browse-crumb{border:none;background:transparent;padding:1px 3px;border-radius:4px;color:var(--dsw-alias-label-tertiary,#9a9a9a);font-family:inherit;font-size:11px;cursor:pointer;max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".bw-browse-crumb:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.15));color:var(--dsw-alias-label-primary,#e6e6e6)}",
    ".bw-browse-crumb:disabled{opacity:.5;cursor:default}",
    ".bw-browse-crumb-current{color:var(--dsw-alias-label-primary,#e6e6e6);font-weight:500}",
    ".bw-browse-list{display:flex;flex-direction:column;gap:1px;max-height:min(42vh,260px);overflow-y:auto;padding:2px 0;border-top:1px solid var(--dsw-alias-border-l2,rgba(127,127,127,.18));border-bottom:1px solid var(--dsw-alias-border-l2,rgba(127,127,127,.18))}",
    ".bw-browse-row-seat{display:block}",
    ".bw-browse-row{min-height:30px}",
    ".bw-browse-row-arrow{flex:none;display:grid;place-items:center;color:var(--dsw-alias-label-quaternary,#8a8a8a)}",
    ".bw-browse-tools{display:flex;align-items:center;gap:8px;flex-wrap:wrap}",
    ".bw-browse-hidden{border:none;background:transparent;padding:0;color:var(--dsw-alias-label-quaternary,#8a8a8a);font-family:inherit;font-size:11px;cursor:pointer}",
    ".bw-browse-hidden:hover{color:var(--dsw-alias-label-secondary,#b8b8b8)}",
    ".bw-browse-hidden-on{color:var(--dsw-alias-brand-primary,#5b8def)}",
    ".bw-browse-spacer{flex:1}",
    ".bw-browse-new{display:flex;align-items:center;gap:6px}",
    ".bw-browse-new .bw-input{flex:1;min-width:0}",
    ".bw-browse-error{display:flex;flex-direction:column;gap:4px}",
    ".bw-browse-error-actions{display:flex;justify-content:flex-end}",
    ".bw-modal-actions{display:flex;justify-content:flex-end;gap:8px}",
    ".bw-btn{height:28px;padding:0 14px;border-radius:6px;font-size:12.5px;cursor:pointer;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));background:transparent;color:var(--dsw-alias-label-primary,#e6e6e6);font-family:inherit}",
    ".bw-btn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.12))}",
    ".bw-btn-primary{background:var(--dsw-alias-brand-primary,#5b8def);border-color:transparent;color:var(--dsw-alias-brand-text,#fff)}",
    ".bw-btn-primary:hover{background:var(--dsw-alias-button-primary-hover,var(--dsw-alias-brand-primary,#5b8def))}",
    ".bw-btn:disabled{opacity:.5;cursor:default}",
    ".bw-error-text{font-size:12.5px;color:var(--dsw-alias-state-error-primary,#f85149);word-break:break-all;max-width:380px}",
    ".bw-dialog-input-row{display:flex;gap:6px;align-items:center}",
    // Add-workspace destination pickers: a real click-to-select list (the
    // native <datalist> popup the field used before rendered outside the
    // dialog, needed typing, and covered the footer buttons). The list is
    // in-flow under its trigger and scrolls inside a fixed max-height, so
    // the dialog stays clear of the viewport.
    // The name-path control carries its chevron INSIDE the box, exactly like
    // the section trigger above it: one control shape per dialog, no second
    // outlined button sitting beside the field.
    ".bw-picker{position:relative}",
    ".bw-field-row{position:relative;min-width:0}",
    ".bw-field-row .bw-input{display:block;width:100%;padding-right:26px}",
    ".bw-field-caret{position:absolute;right:3px;top:50%;transform:translateY(-50%);width:20px;height:20px;display:grid;place-items:center;padding:0;border:none;border-radius:5px;background:transparent;color:var(--dsw-alias-label-tertiary,#9a9a9a);cursor:pointer}",
    ".bw-field-caret:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.15));color:var(--dsw-alias-label-primary,#e6e6e6)}",
    ".bw-field-caret:disabled{opacity:.5;cursor:default}",
    ".bw-picker-trigger{display:flex;align-items:center;gap:6px;width:100%;box-sizing:border-box;height:26px;padding:0 8px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:6px;background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.1));color:var(--dsw-alias-label-primary,#e6e6e6);font-family:inherit;font-size:12px;text-align:left;cursor:pointer}",
    ".bw-picker-trigger:hover{border-color:var(--dsw-alias-border-l2,rgba(127,127,127,.4))}",
    '.bw-picker-trigger[aria-expanded="true"]{border-color:var(--dsw-alias-brand-primary,#5b8def)}',
    ".bw-picker-trigger:disabled{opacity:.5;cursor:default}",
    ".bw-picker-value{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".bw-picker-value-muted{color:var(--dsw-alias-label-tertiary,#9a9a9a)}",
    ".bw-picker-caret{flex:none;display:grid;place-items:center;color:var(--dsw-alias-label-tertiary,#9a9a9a)}",
    // The raised list surface: the dialog itself sits on bg-layer-2, so the list uses the overlay surface plus its own border/shadow to separate from the card underneath.
    // It is a FIXED popover (geometry written inline by PickerList): the
    // dialog keeps its height while a list is open, and the modal card's
    // overflow:hidden cannot crop it.
    ".bw-picker-list{position:fixed;z-index:1100;display:flex;flex-direction:column;overflow-y:auto;padding:4px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:8px;background:var(--dsw-alias-bg-overlay,rgba(127,127,127,.08));box-shadow:0 6px 18px rgba(0,0,0,.16)}",
    ".bw-picker-row{display:flex;align-items:center;gap:6px;width:100%;box-sizing:border-box;min-height:26px;padding:0 6px;border:none;border-radius:6px;background:transparent;color:var(--dsw-alias-label-primary,#e6e6e6);font-family:inherit;font-size:12px;text-align:left;cursor:pointer}",
    ".bw-picker-row:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.15))}",
    ".bw-picker-row:disabled{opacity:.5;cursor:default}",
    ".bw-picker-row-on{background:color-mix(in srgb,var(--dsw-alias-brand-primary,#5b8def) 14%,transparent)}",
    ".bw-picker-check{flex:none;width:14px;display:grid;place-items:center;color:var(--dsw-alias-brand-primary,#5b8def)}",
    ".bw-picker-row-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".bw-picker-heading{padding:6px 6px 2px;font-size:11px;font-weight:600;letter-spacing:.02em;color:var(--dsw-alias-label-quaternary,#8a8a8a)}",
    ".bw-picker-empty{padding:4px 6px;font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a)}",
    ".bw-picker-new{display:flex;align-items:center;gap:6px;padding:4px 2px 2px}",
    ".bw-picker-new .bw-input{flex:1;min-width:0}",
    ".bw-picker-error{padding:4px 6px 0;font-size:11px;color:var(--dsw-alias-state-error-primary,#f85149)}",
    ".bw-btn-sm{height:24px;padding:0 10px;font-size:12px}",
    ".bw-preview-line{font-size:11px;color:var(--dsw-alias-label-tertiary,#9a9a9a);word-break:break-all}",
    ".bw-glow-row{display:flex;align-items:center;gap:10px}",
    ".bw-slider{flex:1;accent-color:var(--dsw-alias-brand-primary,#5b8def);height:22px}",
    ".bw-glow-value{min-width:44px;text-align:right;font-size:12px;color:var(--dsw-alias-label-secondary,#b8b8b8);font-variant-numeric:tabular-nums}",
    ".bw-preview{display:flex;align-items:center;gap:8px;padding:6px 8px;border:1px dashed var(--dsw-alias-border-l2,rgba(127,127,127,.3));border-radius:6px;min-height:28px}",
    ".bw-preview-icon{flex:none;display:grid;place-items:center;width:20px;height:20px;color:var(--dsw-alias-label-primary,#e6e6e6)}",
    ".bw-preview-icon svg{width:18px;height:18px}",
    ".bw-preview-label{font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:18px}",
    ".bw-pulse{display:inline-flex;align-items:center;justify-content:center;animation:bw-breathe 1.8s ease-in-out infinite}",
    "@keyframes bw-breathe{0%,100%{filter:drop-shadow(0 0 1px var(--bw-pulse-color));opacity:.55}50%{filter:drop-shadow(0 0 6px var(--bw-pulse-color));opacity:1}}",
    ".bw-pulse-text{animation:bw-breathe-text 1.8s ease-in-out infinite}",
    "@keyframes bw-breathe-text{0%,100%{text-shadow:0 0 1px var(--bw-pulse-color);opacity:.65}50%{text-shadow:0 0 7px var(--bw-pulse-color);opacity:1}}",
    ".bw-pin-mark{flex:none;display:grid;place-items:center;color:var(--dsw-alias-brand-primary,#5b8def)}",
    ".bw-session-row-pinned{box-shadow:inset 2px 0 0 var(--dsw-alias-brand-primary,#5b8def);background:color-mix(in srgb,var(--dsw-alias-brand-primary,#5b8def) 9%,transparent)}",
    ".bw-session-row-pinned:hover{background:color-mix(in srgb,var(--dsw-alias-brand-primary,#5b8def) 13%,transparent)}",
    ".bw-row-current.bw-session-row-pinned{background:color-mix(in srgb,var(--dsw-specific-sidebar-nav-item-active,rgba(91,141,239,.16)) 55%,var(--dsw-alias-brand-primary,#5b8def) 9%)}",
    // "Needs you" overview: header + the same session rows as the tree, so the
    // header carries the count even while collapsed. The × stays out of the way
    // until the header is hovered.
    ".bw-pending-section{flex:none;margin:0 0 4px;padding:0 0 4px;border-bottom:1px solid var(--dsw-alias-border-l2,rgba(127,127,127,.18))}",
    ".bw-pending-header{display:flex;align-items:center;gap:4px;padding:6px 4px 2px;font-size:11px;font-weight:600;letter-spacing:.02em;color:var(--dsw-alias-label-quaternary,#8a8a8a);user-select:none;cursor:pointer;border-radius:6px}",
    ".bw-pending-header:hover{color:var(--dsw-alias-label-secondary,#b8b8b8)}",
    ".bw-pending-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".bw-pending-flag{flex:none;font:inherit;font-size:10px;line-height:14px;padding:0 5px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:999px;background:transparent;color:var(--dsw-alias-label-quaternary,#8a8a8a);cursor:pointer}",
    ".bw-pending-flag:hover{color:var(--dsw-alias-label-secondary,#b8b8b8);border-color:var(--dsw-alias-border-l2,rgba(127,127,127,.4))}",
    ".bw-pending-header .bw-chevron{color:inherit}",
    ".bw-pending-hide{width:18px;height:18px;opacity:0}",
    ".bw-pending-header:hover .bw-pending-hide,.bw-pending-hide:focus-visible{opacity:1}",
    ".bw-pinned-section{flex:none;margin:0 6px 4px;padding:0 0 4px;border-bottom:1px solid var(--dsw-alias-border-l2,rgba(127,127,127,.18))}",
    ".bw-pinned-header{display:flex;align-items:center;gap:5px;padding:8px 4px 3px;font-size:11px;font-weight:600;letter-spacing:.02em;color:var(--dsw-alias-label-quaternary,#8a8a8a);user-select:none}",
    ".bw-pinned-header .bw-pin-mark{color:var(--dsw-alias-label-quaternary,#8a8a8a)}",
    ".bw-pin-ind{flex:none;display:inline-flex;align-items:center;gap:2px;color:var(--dsw-alias-brand-primary,#5b8def);font-size:10.5px;font-variant-numeric:tabular-nums}",
    // Pinned-tray rows keep the title readable in the narrow sidebar: the
    // workspace tag shrinks to a compact pill, the title guarantees a
    // minimal readable width, and under ~280px containers the relative
    // time hides in favor of the tag (container query; older engines just
    // show both and squeeze the tag instead).
    ".bw-pinned-ws-tag{flex:none;max-width:84px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;line-height:16px;color:var(--dsw-alias-label-quaternary,#8a8a8a);border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:4px;padding:0 4px}",
    // Badge text ships as generated content (see renderWsTag): a real text
    // child inside a session row reads as a workspace label to the third-party
    // context-menu plugin and would swap the session menu for the workspace one.
    ".bw-pinned-ws-tag::after{content:attr(data-tag)}",
    ".bw-bucket-header{display:flex;align-items:center;gap:5px;padding:8px 4px 3px;font-size:11px;font-weight:600;letter-spacing:.02em;color:var(--dsw-alias-label-quaternary,#8a8a8a);user-select:none}",
    ".bw-sort-menu-item{display:flex;align-items:center;gap:8px}",
    ".bw-sort-menu-check{flex:none;width:14px;display:grid;place-items:center;color:var(--dsw-alias-brand-primary,#5b8def)}",
    ".bw-ctx-subitem{padding-left:26px;font-size:12px;color:var(--dsw-alias-label-secondary,#b8b8b8)}",
    ".bw-tray-row .bw-row-label{min-width:56px}",
    "@container (max-width: 280px){.bw-tray-row .bw-row-time{display:none}}",
    // Timeline rows show the relative time by default and swap to the
    // workspace tag on hover (time already hides via .bw-row:hover rules).
    ".bw-ws-tag-hover{display:none}",
    ".bw-row:hover .bw-ws-tag-hover{display:inline-block}",
    // Our timeline bubbles: the primitives bubble is translucent by token
    // and washes out over theme wallpapers — re-surface it with the same
    // tokens as the context menu (opaque overlay + blur + label color).
    // Scoped to OUR bubbles only (direct children of our tree/section),
    // so official tooltips elsewhere are untouched.
    ".bw-tree > span[data-side], .bw-pinned-section > span[data-side]{background:var(--dsw-specific-menu,var(--dsw-alias-bg-overlay,rgba(28,28,32,.88)));color:var(--dsw-alias-label-primary,#e6e6e6);-webkit-backdrop-filter:var(--dsh-any-blur-card-panels,blur(12px) saturate(1.15));backdrop-filter:var(--dsh-any-blur-card-panels,blur(12px) saturate(1.15));box-shadow:0 8px 24px rgba(0,0,0,.4);padding:6px 10px;font-size:12px;line-height:18px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.3))}",
    ".bw-seg-btn .bw-pin-mark{color:currentColor}",
    // ---- row density (B10) ---------------------------------------------------
    // Three tiers, applied as one class on the sidebar root. Only row metrics
    // change: the tree, chips and menus keep their sizes, so the density reads as
    // "more rows fit" without turning the whole panel into small print.
    ".bw-density-compact .bw-header{padding:8px 10px 2px}",
    ".bw-density-compact .bw-row{min-height:24px;font-size:12.5px}",
    ".bw-density-compact .bw-session-row{min-height:22px;font-size:12px}",
    ".bw-density-compact .bw-sgroup-row{min-height:21px}",
    ".bw-density-compact .bw-workspace-group{min-height:28px;margin-top:6px}",
    ".bw-density-compact .bw-tree{padding-bottom:8px}",
    ".bw-density-dense .bw-header{padding:6px 10px 1px}",
    ".bw-density-dense .bw-row{min-height:21px;gap:4px;font-size:12px}",
    ".bw-density-dense .bw-session-row{min-height:20px;font-size:11.5px}",
    ".bw-density-dense .bw-sgroup-row{min-height:19px}",
    ".bw-density-dense .bw-workspace-group{min-height:24px;margin-top:4px;font-size:12px}",
    ".bw-density-dense .bw-row-time,.bw-density-dense .bw-row-count,.bw-density-dense .bw-count-pill{font-size:10px}",
    ".bw-density-dense .bw-tree{padding-bottom:6px}",
    // ---- emoji glyphs (B10 appearance) --------------------------------------
    // An emoji replaces the folder / workspace SVG; line-height 1 keeps the row
    // height identical to an icon row at every density.
    ".bw-emoji{display:inline-flex;align-items:center;justify-content:center;font-size:14px;line-height:1}",
    ".bw-emoji-grid{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}",
    ".bw-emoji-cell{width:28px;height:28px;display:grid;place-items:center;padding:0;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:6px;background:transparent;cursor:pointer;font-size:15px;line-height:1}",
    ".bw-emoji-cell:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.12))}",
    ".bw-emoji-cell-active{border-color:var(--dsw-alias-brand-primary,#5b8def);outline:2px solid var(--dsw-alias-brand-primary,#5b8def);outline-offset:-2px}",
    // ---- pinned workspaces (B10) --------------------------------------------
    ".bw-workspace-pinned{box-shadow:inset 2px 0 0 color-mix(in srgb,var(--dsw-alias-brand-primary,#5b8def) 70%,transparent)}",
    ".bw-pinned-ws-section{flex:none;margin:0 6px 6px;padding:0 0 4px;border-bottom:1px solid var(--dsw-alias-border-l2,rgba(127,127,127,.18))}",
    ".bw-pinned-ws-header{display:flex;align-items:center;gap:5px;padding:6px 4px 2px;font-size:11px;font-weight:600;letter-spacing:.02em;color:var(--dsw-alias-label-quaternary,#8a8a8a);user-select:none}",
    // ---- load-more footer (B11) ---------------------------------------------
    // Serious-looking but quiet: one line that says how many rows remain and
    // loads the next tier when it scrolls into view.
    ".bw-more{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:1px 0;padding:4px 10px 4px 26px;border-radius:6px;font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a);cursor:pointer;user-select:none}",
    ".bw-more:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.1));color:var(--dsw-alias-label-secondary,#b8b8b8)}",
    ".bw-more:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5b8def);outline-offset:-2px}",
    ".bw-more-count{font-variant-numeric:tabular-nums}",
    // ---- search: grouped content hits + commands (B11) ----------------------
    // A content hit is a message inside a session, so the panel groups hits
    // under one session header and nests assistant paragraphs under the user
    // question they answer. Marks come from FTS5's snippet delimiters.
    ".bw-search-group{margin:2px 0 2px}",
    ".bw-search-group-head{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;padding:5px 8px 3px;border:none;background:transparent;color:var(--dsw-alias-label-secondary,#b8b8b8);font-family:inherit;font-size:11px;text-align:left;cursor:pointer;border-radius:6px}",
    ".bw-search-group-head:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.1))}",
    ".bw-search-group-title{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;font-size:12px;color:var(--dsw-alias-label-primary,#e6e6e6)}",
    ".bw-search-group-ws{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10.5px;color:var(--dsw-alias-label-quaternary,#8a8a8a)}",
    ".bw-search-group-count{flex:none;margin-left:auto;font-size:10.5px;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-quaternary,#8a8a8a)}",
    ".bw-search-hit-row{display:flex;align-items:flex-start;gap:6px;padding:3px 8px 3px 38px;font-size:11.5px;line-height:16px;color:var(--dsw-alias-label-secondary,#b8b8b8)}",
    ".bw-search-hit-row-sub{padding-left:50px}",
    ".bw-search-hit-role{flex:none;margin-top:1px;font-size:9.5px;line-height:14px;padding:0 4px;border-radius:4px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.28));color:var(--dsw-alias-label-quaternary,#8a8a8a)}",
    ".bw-search-hit-text{flex:1;min-width:0;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;cursor:pointer}",
    ".bw-search-hit-text:hover{color:var(--dsw-alias-label-primary,#e6e6e6)}",
    ".bw-search-hit-time{flex:none;margin-left:auto;font-size:10px;color:var(--dsw-alias-label-quaternary,#8a8a8a);font-variant-numeric:tabular-nums}",
    ".bw-search-mark{background:color-mix(in srgb,var(--dsw-alias-state-business-primary,#ffb02e) 34%,transparent);border-radius:2px;color:inherit;padding:0 1px}",
    ".bw-search-command{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;padding:6px 8px;border:none;border-radius:6px;background:transparent;color:var(--dsw-alias-label-primary,#e6e6e6);font-family:inherit;font-size:12.5px;text-align:left;cursor:pointer}",
    ".bw-search-command:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.14))}",
    ".bw-search-command-hint{flex:none;margin-left:auto;font-size:10.5px;color:var(--dsw-alias-label-quaternary,#8a8a8a)}",
    ".bw-search-command-icon{flex:none;display:grid;place-items:center;width:14px;height:14px;color:var(--dsw-alias-label-tertiary,#9a9a9a)}",
    // Jump-to-hit flash: the conversation view is the host's, so the marker is a
    // transient class on the nearest message container rather than a change of
    // markup. It fades out on its own; nothing is left behind.
    "@keyframes bw-hit-flash{0%{background:color-mix(in srgb,var(--dsw-alias-brand-primary,#5b8def) 26%,transparent)}100%{background:transparent}}",
    ".bw-hit-flash{animation:bw-hit-flash 2.2s ease-out;border-radius:8px;box-shadow:0 0 0 2px color-mix(in srgb,var(--dsw-alias-brand-primary,#5b8def) 55%,transparent)}"
  ].join("");

  // src/client/ui/base.ts
  var BTN = (props) => ui.Button ? E(ui.Button, props) : E("button", { type: "button", className: cls("bw-btn", props.variant === "primary" && "bw-btn-primary", props.className), onClick: props.onClick, disabled: props.disabled }, props.children);
  function TextDialog({ title, hint, initial: initial2, confirmLabel, onConfirm, onClose, t }) {
    const [value, setValue] = React.useState(initial2);
    const inputRef = React.useRef(null);
    React.useEffect(() => {
      if (inputRef.current) {
        inputRef.current.focus();
        inputRef.current.select();
      }
    }, []);
    const commit = () => onConfirm(value);
    return E(
      ui.Modal,
      {
        open: true,
        onClose,
        closeLabel: t("close"),
        title,
        footer: E(
          "div",
          { className: "bw-modal-actions" },
          E(BTN, { variant: "outline", onClick: onClose }, t("cancel")),
          E(BTN, { variant: "primary", onClick: commit }, confirmLabel || t("confirm"))
        )
      },
      E(
        "div",
        { className: "bw-modal-body" },
        E(
          "div",
          { className: "bw-field" },
          E("input", {
            ref: inputRef,
            className: "bw-input",
            value,
            onChange: (e) => setValue(e.target.value),
            onKeyDown: (e) => {
              if (e.key === "Enter") commit();
            }
          }),
          hint ? E("div", { className: "bw-hint" }, hint) : null
        )
      ),
      StyleNode()
    );
  }
  function ConfirmDialog({ title, body, onConfirm, onClose, confirmLabel, danger, busy, t }) {
    return E(ui.Modal, {
      open: true,
      onClose,
      closeLabel: t("close"),
      title,
      footer: E(
        "div",
        { className: "bw-modal-actions" },
        E(BTN, { variant: "outline", onClick: onClose, disabled: busy }, t("cancel")),
        E(BTN, { variant: "primary", className: danger ? "bw-confirm-danger" : void 0, onClick: onConfirm, disabled: busy }, confirmLabel || t("confirm"))
      )
    }, E("div", { className: "bw-modal-body" }, E("div", { className: "bw-hint" }, body)), StyleNode());
  }
  function createQuietBoundary() {
    return class Boundary extends React.Component {
      constructor(props) {
        super(props);
        this.state = { failed: false };
      }
      static getDerivedStateFromError() {
        return { failed: true };
      }
      componentDidCatch(error, info) {
        console.error("[dsh-workspace-plus] render error (region degraded to empty)", error, info);
      }
      render() {
        return this.state.failed ? null : this.props.children;
      }
    };
  }
  var PICKER_LIST_MAX = 168;
  function PickerList({ anchorRef, label, preferAbove = false, onKeyDown, children }) {
    const listRef = React.useRef(null);
    const [box, setBox] = React.useState(null);
    const place = () => {
      const anchor = anchorRef.current;
      const list = listRef.current;
      if (!anchor || !list) return;
      const rect = anchor.getBoundingClientRect();
      const gap = 4;
      const margin = 8;
      const content = Math.min(list.scrollHeight, PICKER_LIST_MAX);
      const spaceBelow = window.innerHeight - rect.bottom - margin - gap;
      const spaceAbove = rect.top - margin - gap;
      const fitsBelow = spaceBelow >= content;
      const fitsAbove = spaceAbove >= content;
      const below = fitsBelow && fitsAbove ? !preferAbove : fitsBelow ? true : fitsAbove ? false : spaceBelow >= spaceAbove;
      const maxHeight = Math.max(72, Math.min(content, below ? spaceBelow : spaceAbove));
      const height = Math.min(content, maxHeight);
      const next = {
        left: Math.round(rect.left),
        top: Math.round(below ? rect.bottom + gap : rect.top - gap - height),
        width: Math.round(rect.width),
        maxHeight: Math.round(maxHeight)
      };
      setBox((prev) => prev !== null && prev.left === next.left && prev.top === next.top && prev.width === next.width && prev.maxHeight === next.maxHeight ? prev : next);
    };
    React.useLayoutEffect(() => {
      place();
    });
    React.useEffect(() => {
      const onMove = () => place();
      window.addEventListener("resize", onMove);
      window.addEventListener("scroll", onMove, true);
      return () => {
        window.removeEventListener("resize", onMove);
        window.removeEventListener("scroll", onMove, true);
      };
    }, []);
    return E("div", {
      ref: listRef,
      className: "bw-picker-list",
      role: "listbox",
      "aria-label": label,
      // First paint stays invisible until the anchor is measured (the layout
      // effect runs before paint, so nothing flickers).
      style: box === null ? { position: "fixed", left: 0, top: 0, width: 240, maxHeight: PICKER_LIST_MAX, visibility: "hidden" } : { position: "fixed", left: box.left, top: box.top, width: box.width, maxHeight: box.maxHeight },
      onKeyDown
    }, children);
  }
  var renderWsTag = (workspaceTag, tagOnHover) => E("span", {
    className: cls("bw-pinned-ws-tag", tagOnHover && "bw-ws-tag-hover"),
    title: workspaceTag,
    "data-tag": workspaceTag
  });
  var StyleNode = () => E("style", null, CSS_TEXT);

  // src/client/core/search.ts
  var SEARCH_QUERY_MAX_UNITS = 500;
  function sanitizeQuery(text, maxUnits = SEARCH_QUERY_MAX_UNITS) {
    const cleaned = String(text ?? "").replace(/\0/g, "");
    if (cleaned.length <= maxUnits) return cleaned;
    const cut = cleaned.charCodeAt(maxUnits - 1);
    const end = cut >= 55296 && cut <= 56319 ? maxUnits - 1 : maxUnits;
    return cleaned.slice(0, end);
  }
  var normalizeQuery = (text) => sanitizeQuery(text).trim();
  function basenameOfCwd(cwd) {
    if (typeof cwd !== "string") return "";
    const trimmed = cwd.trim().replace(/[\\/]+$/, "");
    if (trimmed === "") return "";
    const slash = Math.max(trimmed.lastIndexOf("/"), trimmed.lastIndexOf("\\"));
    return slash >= 0 ? trimmed.slice(slash + 1) : trimmed;
  }
  function searchCandidates(list, workspaceLabelOf) {
    const ids = Array.isArray(list && list.ids) ? list.ids : Object.keys(list && list.byId || {});
    const byId = list && list.byId || {};
    const out = [];
    for (const id of ids) {
      const summary = byId[id];
      if (!summary || summary.blank === true) continue;
      if (summary.origin === "subagent" || summary.origin === "side") continue;
      const sid = String(id);
      const workspace = workspaceLabelOf(sid);
      const title = String(summary.displayTitle || summary.title || "") || sid;
      const candidate = {
        id: sid,
        title,
        workspace,
        updatedAt: Number(summary.updatedAt) || 0
      };
      if (typeof summary.title === "string" && summary.title !== "" && summary.title !== title) {
        candidate.rawTitle = summary.title;
      }
      if (workspace === "") {
        const leaf = basenameOfCwd(summary.cwd);
        if (leaf !== "") candidate.cwdLeaf = leaf;
      }
      out.push(candidate);
    }
    return out;
  }
  var PRINTABLE_ASCII = /^[\x20-\x7e]*$/;
  var DIACRITIC = /[\u0300-\u036f]/gu;
  var STROKED = {
    "\xF8": "o",
    "\xD8": "O",
    "\u0142": "l",
    "\u0141": "L",
    "\u0111": "d",
    "\u0110": "D",
    "\xF0": "d",
    "\xD0": "D",
    "\u0131": "i",
    "\u0127": "h",
    "\u0126": "H",
    "\u0167": "t",
    "\u0166": "T"
  };
  var STROKED_CHAR = /[øØłŁđĐðÐıħĦŧŦ]/gu;
  var WORD_CHAR = /[\p{L}\p{N}]/u;
  var UPPER = new RegExp("\\p{Lu}", "u");
  var LOWER = new RegExp("\\p{Ll}", "u");
  var UNSPACED = /[\p{scx=Han}\p{scx=Hira}\p{scx=Kana}\p{scx=Hang}]/u;
  var TIER_FUZZY_PREFIX = 4;
  var TIER_FUZZY_SUBSTRING = 3;
  var TIER_FUZZY_SUBSEQUENCE = 2;
  var TIER_SUBSTRING_ID = 1;
  function stripDiacritics(value) {
    if (PRINTABLE_ASCII.test(value)) return value;
    return value.normalize("NFKD").replace(DIACRITIC, "").normalize("NFKC").replace(STROKED_CHAR, (ch) => STROKED[ch] || ch);
  }
  function foldText(value) {
    return stripDiacritics(value).toLowerCase();
  }
  function codePointAtOffset(text, index) {
    const cp = text.codePointAt(index);
    return cp === void 0 ? "" : String.fromCodePoint(cp);
  }
  function codePointBeforeOffset(text, index) {
    const low = text.charCodeAt(index - 1);
    const start = low >= 56320 && low <= 57343 && index >= 2 ? index - 2 : index - 1;
    return codePointAtOffset(text, start);
  }
  function isWordStart(text, index) {
    if (index === 0) return true;
    const char = codePointAtOffset(text, index);
    const prev = codePointBeforeOffset(text, index);
    return !WORD_CHAR.test(prev) || UNSPACED.test(char) || UPPER.test(char) && LOWER.test(prev);
  }
  function wordStartFuzzyScore(termFolded, stripped, folded) {
    if (termFolded.length === 0 || termFolded.length > folded.length) return void 0;
    let scan = 0;
    for (const ch of termFolded) {
      scan = folded.indexOf(ch, scan);
      if (scan < 0) return void 0;
      scan += ch.length;
    }
    const termChars = Array.from(termFolded);
    const starts = [];
    let offset = 0;
    for (const ch of stripped) {
      if (isWordStart(stripped, offset)) starts.push(offset);
      offset += ch.length;
    }
    let best;
    const firstChar = termChars[0];
    for (const start of starts) {
      if (codePointAtOffset(folded, start) !== firstChar) continue;
      let pos = start + firstChar.length;
      let prevPos = start;
      let consecutive = 0;
      let wordHits = 1;
      let matched = true;
      for (let i = 1; i < termChars.length; i += 1) {
        const target = termChars[i];
        let nextPos = -1;
        if (pos < folded.length && codePointAtOffset(folded, pos) === target) {
          nextPos = pos;
        } else {
          for (const ws of starts) {
            if (ws < pos) continue;
            if (codePointAtOffset(folded, ws) === target) {
              nextPos = ws;
              break;
            }
          }
          if (nextPos < 0) nextPos = folded.indexOf(target, pos);
        }
        if (nextPos < 0) {
          matched = false;
          break;
        }
        if (nextPos === prevPos + codePointAtOffset(folded, prevPos).length) consecutive += 1;
        if (isWordStart(stripped, nextPos)) wordHits += 1;
        prevPos = nextPos;
        pos = nextPos + target.length;
      }
      if (!matched) continue;
      const span = Math.max(1, pos - start);
      const compactness = termFolded.length / span;
      const bonus = wordHits / termChars.length * 0.45 + consecutive / Math.max(1, termChars.length - 1) * 0.3 + compactness * 0.24;
      const score = Math.min(0.99, Math.max(0.01, bonus));
      if (best === void 0 || score > best) best = score;
    }
    return best;
  }
  function scoreCandidateTerm(termFolded, fuzzyKeys, substringKeys) {
    let best;
    const take = (score) => {
      if (best === void 0 || score > best) best = score;
    };
    for (const raw of fuzzyKeys) {
      if (!raw) continue;
      const stripped = stripDiacritics(raw);
      const folded = stripped.toLowerCase();
      const at = folded.indexOf(termFolded);
      if (at === 0) take(TIER_FUZZY_PREFIX);
      else if (at > 0) take(TIER_FUZZY_SUBSTRING);
      else {
        const fuzzy = wordStartFuzzyScore(termFolded, stripped, folded);
        if (fuzzy !== void 0) take(TIER_FUZZY_SUBSEQUENCE + fuzzy);
      }
    }
    for (const raw of substringKeys) {
      if (!raw) continue;
      if (foldText(raw).includes(termFolded)) take(TIER_SUBSTRING_ID);
    }
    return best;
  }
  function localSearch(candidates, query) {
    const normalized = normalizeQuery(query);
    if (normalized === "") return [];
    const terms = normalized.split(/\s+/u).map(foldText).filter((term) => term !== "");
    if (terms.length === 0) return [];
    const ranked = [];
    for (const candidate of candidates) {
      const fuzzyKeys = [candidate.title];
      if (candidate.rawTitle) fuzzyKeys.push(candidate.rawTitle);
      if (candidate.workspaceFull) fuzzyKeys.push(candidate.workspaceFull);
      if (candidate.workspace) fuzzyKeys.push(candidate.workspace);
      if (candidate.cwdLeaf) fuzzyKeys.push(candidate.cwdLeaf);
      const substringKeys = [candidate.id];
      let total = 0;
      let ok = true;
      for (const term of terms) {
        const score = scoreCandidateTerm(term, fuzzyKeys, substringKeys);
        if (score === void 0) {
          ok = false;
          break;
        }
        total += score;
      }
      if (ok) ranked.push({ candidate, score: total });
    }
    ranked.sort((a, b) => b.score - a.score || b.candidate.updatedAt - a.candidate.updatedAt);
    return ranked.map((entry) => entry.candidate);
  }
  function recentSearchRows(candidates, limit) {
    const max = Math.max(0, Math.trunc(limit));
    return candidates.slice().sort((a, b) => b.updatedAt - a.updatedAt).slice(0, max);
  }
  var MARK_OPEN = "";
  var MARK_CLOSE = "";
  function snippetParts(snippet) {
    const parts = [];
    let rest = String(snippet ?? "");
    while (rest !== "") {
      const open = rest.indexOf(MARK_OPEN);
      if (open < 0) {
        if (rest !== "") parts.push({ text: rest });
        break;
      }
      if (open > 0) parts.push({ text: rest.slice(0, open) });
      const close = rest.indexOf(MARK_CLOSE, open + 1);
      const text = close < 0 ? rest.slice(open + 1) : rest.slice(open + 1, close);
      if (text !== "") parts.push({ text, mark: true });
      rest = close < 0 ? "" : rest.slice(close + 1);
    }
    return parts;
  }
  function groupContentHits(content, byId, limit) {
    const max = Math.max(0, Math.trunc(limit));
    const groups = [];
    const indexOf = /* @__PURE__ */ new Map();
    const seenHits = /* @__PURE__ */ new Set();
    let hasMore = false;
    for (const item of content || []) {
      if (!item || typeof item.sessionId !== "string") continue;
      const session = byId(item.sessionId);
      if (!session) continue;
      let index = indexOf.get(item.sessionId);
      if (index === void 0) {
        if (groups.length >= max) {
          hasMore = true;
          continue;
        }
        index = groups.length;
        indexOf.set(item.sessionId, index);
        groups.push({ session, hits: [] });
      }
      const group = groups[index];
      const seq = Number(item.seq) || 0;
      const id = item.sessionId + ":" + String(seq) + ":" + String(item.role || "");
      if (seenHits.has(id)) continue;
      seenHits.add(id);
      const snippet = typeof item.snippet === "string" ? item.snippet : "";
      const role = item.role === "user" ? "user" : item.role === "assistant" ? "assistant" : "unknown";
      group.hits.push({
        id,
        sessionId: item.sessionId,
        seq,
        time: Number(item.time) || 0,
        role,
        snippet,
        parts: snippetParts(snippet)
      });
    }
    for (const group of groups) group.hits.sort((a, b) => a.seq - b.seq || a.time - b.time);
    return { groups, hasMore };
  }
  function matchPaletteItems(items, query, limit) {
    const source = items || [];
    const max = Math.max(0, Math.trunc(limit));
    if (max === 0 || source.length === 0) return [];
    const normalized = normalizeQuery(query);
    if (normalized === "") return source.slice(0, max);
    const terms = normalized.split(/\s+/u).map(foldText).filter((term) => term !== "");
    if (terms.length === 0) return source.slice(0, max);
    const ranked = [];
    for (let index = 0; index < source.length; index += 1) {
      const item = source[index];
      const fuzzyKeys = [item.title];
      const substringKeys = [];
      if (item.detail) substringKeys.push(item.detail);
      if (item.keywords) substringKeys.push(item.keywords);
      let total = 0;
      let ok = true;
      for (const term of terms) {
        const score = scoreCandidateTerm(term, fuzzyKeys, substringKeys);
        if (score === void 0) {
          ok = false;
          break;
        }
        total += score;
      }
      if (ok) ranked.push({ item, score: total, index });
    }
    ranked.sort((a, b) => b.score - a.score || a.index - b.index);
    return ranked.slice(0, max).map((entry) => entry.item);
  }
  function matchCommands(commands, query, limit) {
    const needle = normalizeQuery(query).toLowerCase();
    if (needle === "") return [];
    const max = Math.max(0, Math.trunc(limit));
    const out = [];
    for (const command of commands || []) {
      const haystack = (command.label + " " + (command.keywords || "")).toLowerCase();
      if (!haystack.includes(needle)) continue;
      out.push(command);
      if (out.length >= max) break;
    }
    return out;
  }
  var CONTENT_QUERY_MIN_CODE_POINTS = 2;
  function isContentQueryReady(query) {
    const normalized = normalizeQuery(query);
    if (normalized === "") return false;
    const chars = Array.from(normalized);
    if (chars.length >= CONTENT_QUERY_MIN_CODE_POINTS) return true;
    return chars.length === 1 && UNSPACED.test(chars[0]);
  }
  function createSearchPageCache(options = {}) {
    const max = Math.max(1, Math.trunc(options.max ?? 32));
    const ttlMs = Math.trunc(options.ttlMs ?? 6e4);
    const now = options.now ?? Date.now;
    const entries = /* @__PURE__ */ new Map();
    const keyOf = (query) => normalizeQuery(query);
    return {
      get(query) {
        if (ttlMs <= 0) return void 0;
        const key = keyOf(query);
        if (key === "") return void 0;
        const entry = entries.get(key);
        if (!entry) return void 0;
        if (now() - entry.at > ttlMs) {
          entries.delete(key);
          return void 0;
        }
        entries.delete(key);
        entries.set(key, entry);
        return entry.page;
      },
      set(query, page) {
        if (ttlMs <= 0) return;
        const key = keyOf(query);
        if (key === "") return;
        entries.delete(key);
        entries.set(key, { page, at: now() });
        while (entries.size > max) {
          const oldest = entries.keys().next();
          if (oldest.done === true) break;
          entries.delete(oldest.value);
        }
      },
      clear() {
        entries.clear();
      },
      get size() {
        return entries.size;
      }
    };
  }
  var CONTENT_UNAVAILABLE = /SESSION_QUERY_SEARCH_DISABLED|session search is disabled|session search is unavailable/i;
  function isContentSearchUnavailable(reason) {
    if (reason === null || reason === void 0) return false;
    const code = reason.code;
    if (typeof code === "string" && CONTENT_UNAVAILABLE.test(code)) return true;
    const message = reason instanceof Error ? reason.message : typeof reason === "string" ? reason : typeof reason.message === "string" ? String(reason.message) : "";
    return CONTENT_UNAVAILABLE.test(message);
  }
  function searchFailure(result) {
    const envelope = result || {};
    const error = envelope.error;
    const message = (typeof error === "object" && error !== null && typeof error.message === "string" && error.message !== "" ? error.message : void 0) || (typeof error === "string" && error !== "" ? error : void 0) || (typeof envelope.message === "string" && envelope.message !== "" ? envelope.message : void 0) || "session search failed";
    const failure = new Error(message);
    if (typeof error === "object" && error !== null && typeof error.code === "string" && error.code !== "") failure.code = error.code;
    return failure;
  }

  // src/client/ui/search-host.ts
  var initial = {
    open: false,
    candidates: [],
    limit: 20,
    searchSessions: null,
    contentEnabled: true,
    setContentEnabled: null,
    openSession: null,
    commands: [],
    paletteItems: [],
    quickActions: [],
    onJump: null,
    onUnarchive: null,
    canUnarchive: null,
    onArchivedNotice: null,
    t: null
  };
  var state = initial;
  var listeners = /* @__PURE__ */ new Set();
  var emit = () => {
    for (const listener of [...listeners]) {
      try {
        listener();
      } catch {
      }
    }
  };
  var searchHost = {
    state: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    publish(patch) {
      const next = { ...state, ...patch };
      const changed = Object.keys(patch).some((key) => next[key] !== state[key]);
      if (!changed) return;
      state = next;
      emit();
    },
    show() {
      searchHost.publish({ open: true });
    },
    hide() {
      searchHost.publish({ open: false });
    }
  };
  function useSearchHost() {
    const [snapshot, setSnapshot] = React.useState(state);
    React.useEffect(() => searchHost.subscribe(() => setSnapshot(state)), []);
    return snapshot;
  }

  // src/client/ui/search-overlay.ts
  var SEARCH_DEBOUNCE_MS = 180;
  var SEARCH_SLOW_MS = 600;
  var DEFAULT_LIMIT = 20;
  var COMMAND_LIMIT = 6;
  var ENTITY_CATEGORIES = ["project", "plugin", "skill", "shortcut"];
  var ALL_TAB_ENTITY_LIMIT = 3;
  function SearchOverlay({
    open,
    candidates,
    limit = DEFAULT_LIMIT,
    searchSessions,
    contentEnabled = true,
    onContentToggle,
    commands,
    paletteItems,
    quickActions,
    onOpen,
    onJump,
    onUnarchive,
    canUnarchive,
    onArchivedNotice,
    onClose,
    t
  }) {
    const [query, setQuery] = React.useState("");
    const [tab, setTab] = React.useState("all");
    const [active, setActive] = React.useState(0);
    const [keyboardNav, setKeyboardNav] = React.useState(false);
    const [remote, setRemote] = React.useState({ status: "idle", items: [], hasMore: false });
    const [unavailable, setUnavailable] = React.useState(false);
    const [slow, setSlow] = React.useState(false);
    const [composing, setComposing] = React.useState(false);
    const [failure, setFailure] = React.useState(null);
    const [archivedNotice, setArchivedNotice] = React.useState(false);
    const [infoOpen, setInfoOpen] = React.useState(false);
    const inputRef = React.useRef(null);
    const requestRef = React.useRef(0);
    const cappedLimit = Math.max(1, Math.trunc(Number(limit) || DEFAULT_LIMIT));
    const cache = React.useMemo(() => createSearchPageCache(), [searchSessions]);
    const showContentSwitch = typeof searchSessions === "function" && typeof onContentToggle === "function";
    const contentOn = contentEnabled === true && !unavailable;
    React.useEffect(() => {
      if (!open) return void 0;
      const previous = typeof document !== "undefined" ? document.activeElement : null;
      cache.clear();
      setQuery("");
      setTab("all");
      setActive(0);
      setKeyboardNav(false);
      setRemote({ status: "idle", items: [], hasMore: false });
      setUnavailable(false);
      setSlow(false);
      setComposing(false);
      setFailure(null);
      setArchivedNotice(false);
      setInfoOpen(false);
      const timer = setTimeout(() => {
        const input = inputRef.current;
        if (input && typeof input.focus === "function") input.focus({ preventScroll: true });
      }, 0);
      return () => {
        clearTimeout(timer);
        if (previous && typeof previous.focus === "function") {
          try {
            previous.focus({ preventScroll: true });
          } catch {
          }
        }
      };
    }, [open]);
    const availableTabs = React.useMemo(() => {
      const tabs = ["all", "session"];
      const items = paletteItems || [];
      for (const category of ENTITY_CATEGORIES) {
        if (items.some((item) => item.category === category)) tabs.push(category);
      }
      if (commands && commands.length > 0 || quickActions && quickActions.length > 0) {
        tabs.push("command");
      }
      return tabs;
    }, [paletteItems, commands, quickActions]);
    const showTabs = availableTabs.length > 2;
    const activeTab2 = availableTabs.includes(tab) ? tab : "all";
    const sessionTabActive = activeTab2 === "all" || activeTab2 === "session";
    React.useEffect(() => {
      if (!open) return void 0;
      const trimmed2 = normalizeQuery(query);
      if (!sessionTabActive || typeof searchSessions !== "function" || !contentEnabled || unavailable || composing || !isContentQueryReady(trimmed2)) {
        requestRef.current += 1;
        setFailure(null);
        setRemote({ status: "idle", items: [], hasMore: false });
        return void 0;
      }
      const cached = cache.get(trimmed2);
      if (cached) {
        requestRef.current += 1;
        setFailure(null);
        setRemote({ status: "ready", items: cached.items, hasMore: cached.hasMore });
        return void 0;
      }
      const requestId = requestRef.current + 1;
      requestRef.current = requestId;
      const controller = typeof AbortController === "function" ? new AbortController() : null;
      setFailure(null);
      setRemote({ status: "loading", items: [], hasMore: false });
      const timer = setTimeout(() => {
        searchSessions(trimmed2, controller ? controller.signal : void 0).then((page) => {
          if (requestRef.current !== requestId) return;
          if (controller !== null && controller.signal.aborted) return;
          const items = Array.isArray(page && page.items) ? page.items : [];
          const hasMore = !!(page && page.hasMore);
          cache.set(trimmed2, { items, hasMore });
          setFailure(null);
          setRemote({ status: "ready", items, hasMore });
        }).catch((reason) => {
          if (requestRef.current !== requestId) return;
          if (controller !== null && controller.signal.aborted) return;
          if (isContentSearchUnavailable(reason)) {
            setUnavailable(true);
            setRemote({ status: "idle", items: [], hasMore: false });
            return;
          }
          const message = reason instanceof Error ? reason.message : String(reason);
          setFailure(message.length > 180 ? message.slice(0, 177) + "\u2026" : message);
          setRemote({ status: "error", items: [], hasMore: false });
          console.warn("[dsh-workspace-plus] content search failed", reason);
        });
      }, SEARCH_DEBOUNCE_MS);
      return () => {
        clearTimeout(timer);
        if (controller !== null) controller.abort();
      };
    }, [open, query, sessionTabActive, contentEnabled, unavailable, composing, searchSessions, cache]);
    React.useEffect(() => {
      if (remote.status !== "loading") {
        setSlow(false);
        return void 0;
      }
      const timer = setTimeout(() => setSlow(true), SEARCH_SLOW_MS);
      return () => clearTimeout(timer);
    }, [remote.status]);
    const byId = React.useMemo(() => {
      const map = /* @__PURE__ */ new Map();
      for (const candidate of candidates) if (!map.has(candidate.id)) map.set(candidate.id, candidate);
      return map;
    }, [candidates]);
    const trimmed = normalizeQuery(query);
    const localAll = React.useMemo(() => localSearch(candidates, query), [candidates, query]);
    const local = React.useMemo(() => localAll.slice(0, cappedLimit), [localAll, cappedLimit]);
    const localHasMore = localAll.length > local.length;
    const grouped = React.useMemo(
      () => groupContentHits(remote.items, (id) => byId.get(id), cappedLimit),
      [remote.items, byId, cappedLimit]
    );
    const contentSessionIds = React.useMemo(() => new Set(grouped.groups.map((group) => group.session.id)), [grouped]);
    const localOnly = React.useMemo(() => local.filter((candidate) => !contentSessionIds.has(candidate.id)), [local, contentSessionIds]);
    const commandMatches = React.useMemo(() => matchCommands(commands, query, activeTab2 === "command" ? cappedLimit : COMMAND_LIMIT), [commands, query, activeTab2, cappedLimit]);
    const paletteByCategory = React.useMemo(() => {
      const map = { project: [], plugin: [], skill: [], shortcut: [] };
      for (const item of paletteItems || []) map[item.category].push(item);
      return map;
    }, [paletteItems]);
    const { nodes, rows } = React.useMemo(() => {
      const rows2 = [];
      const nodes2 = [];
      const pushRow = (row) => {
        rows2.push(row);
        nodes2.push({ kind: "row", row, index: rows2.length - 1 });
      };
      if (activeTab2 === "command") {
        const list = trimmed === "" ? (commands && commands.length > 0 ? commands : quickActions || []).slice(0, cappedLimit) : commandMatches;
        if (list.length > 0) {
          nodes2.push({ kind: "section", label: t("search.section.commands") });
          for (const command of list) pushRow({ kind: "command", command });
        }
        return { nodes: nodes2, rows: rows2 };
      }
      if (activeTab2 !== "all" && activeTab2 !== "session") {
        const matches = matchPaletteItems(paletteByCategory[activeTab2], query, cappedLimit);
        if (matches.length > 0) {
          nodes2.push({ kind: "section", label: t("search.section." + activeTab2) });
          for (const item of matches) pushRow({ kind: "palette", item });
        }
        return { nodes: nodes2, rows: rows2 };
      }
      if (trimmed === "") {
        const hasQuick = activeTab2 === "all" && Array.isArray(quickActions) && quickActions.length > 0;
        const recent = recentSearchRows(candidates, hasQuick ? Math.min(8, cappedLimit) : cappedLimit);
        if (recent.length > 0) {
          nodes2.push({ kind: "section", label: t("search.section.chats") });
          for (const candidate of recent) pushRow({ kind: "session", candidate });
        }
        if (hasQuick) {
          nodes2.push({ kind: "section", label: t("search.section.actions") });
          for (const action of quickActions) pushRow({ kind: "command", command: action });
        }
        return { nodes: nodes2, rows: rows2 };
      }
      if (localOnly.length > 0) {
        nodes2.push({ kind: "section", label: t("search.section.chats") });
        for (const candidate of localOnly) pushRow({ kind: "session", candidate });
      }
      if (grouped.groups.length > 0) {
        nodes2.push({ kind: "section", label: t("search.section.content") });
        for (const group of grouped.groups) {
          nodes2.push({ kind: "group", group });
          let seenQuestion = false;
          for (const hit of group.hits) {
            const question = hit.role === "user";
            pushRow({ kind: "hit", hit, question, nested: !question && seenQuestion });
            if (question) seenQuestion = true;
          }
        }
      }
      if (activeTab2 === "all") {
        for (const category of ENTITY_CATEGORIES) {
          const matches = matchPaletteItems(paletteByCategory[category], query, ALL_TAB_ENTITY_LIMIT);
          if (matches.length > 0) {
            nodes2.push({ kind: "section", label: t("search.section." + category) });
            for (const item of matches) pushRow({ kind: "palette", item });
          }
        }
        if (commandMatches.length > 0) {
          nodes2.push({ kind: "section", label: t("search.section.commands") });
          for (const command of commandMatches) pushRow({ kind: "command", command });
        }
      }
      return { nodes: nodes2, rows: rows2 };
    }, [activeTab2, trimmed, query, candidates, localOnly, grouped, paletteByCategory, commands, quickActions, commandMatches, cappedLimit, t]);
    const display = rows;
    const activeKeyRef = React.useRef(null);
    const keyOfRow = (row) => row.kind === "command" ? { key: "cmd-" + row.command.id } : row.kind === "palette" ? { key: "pal-" + row.item.id } : row.kind === "session" ? { key: "s-" + row.candidate.id, sessionId: row.candidate.id } : { key: row.hit.id, sessionId: row.hit.sessionId };
    React.useEffect(() => {
      setActive(0);
      setArchivedNotice(false);
      activeKeyRef.current = null;
    }, [query, activeTab2]);
    React.useEffect(() => {
      const prev = activeKeyRef.current;
      if (prev !== null && prev.query === query && display.length > 0) {
        const exactIdx = display.findIndex((row) => keyOfRow(row).key === prev.key);
        if (exactIdx >= 0) {
          if (exactIdx !== active) setActive(exactIdx);
          return;
        }
        if (prev.sessionId !== void 0) {
          const sameSessionIdx = display.findIndex((row) => keyOfRow(row).sessionId === prev.sessionId);
          if (sameSessionIdx >= 0) {
            if (sameSessionIdx !== active) setActive(sameSessionIdx);
            return;
          }
        }
      }
      if (active >= display.length && display.length > 0) setActive(display.length - 1);
    }, [display, query]);
    React.useEffect(() => {
      const row = display[active];
      if (!row) {
        activeKeyRef.current = null;
        return;
      }
      activeKeyRef.current = { query, ...keyOfRow(row) };
    }, [active, display, query]);
    const mayUnarchive = (sessionId) => {
      if (typeof onUnarchive !== "function") return false;
      if (typeof canUnarchive === "function") return canUnarchive(sessionId);
      return true;
    };
    const triggerUnarchive = (sessionId, event) => {
      if (event) {
        if (typeof event.preventDefault === "function") event.preventDefault();
        if (typeof event.stopPropagation === "function") event.stopPropagation();
      }
      if (!mayUnarchive(sessionId) || typeof onUnarchive !== "function") return;
      setArchivedNotice(false);
      try {
        const pending2 = onUnarchive(sessionId);
        if (pending2 && typeof pending2.catch === "function") {
          pending2.catch((error) => {
            console.warn("[dsh-workspace-plus] session unarchive rejected", error);
          });
        }
      } catch (error) {
        console.warn("[dsh-workspace-plus] session unarchive failed", error);
      }
    };
    const blockArchived = (sessionId) => {
      setArchivedNotice(true);
      if (typeof onArchivedNotice === "function") onArchivedNotice(sessionId);
    };
    const toggleContent = () => {
      if (unavailable || typeof onContentToggle !== "function") return;
      onContentToggle(!contentEnabled);
      const input = inputRef.current;
      if (input && typeof input.focus === "function") {
        try {
          input.focus({ preventScroll: true });
        } catch {
        }
      }
    };
    const activate = (index) => {
      const row = display[index];
      if (!row) return;
      if (row.kind === "command") {
        try {
          row.command.run();
        } catch (error) {
          console.warn("[dsh-workspace-plus] search command failed", error);
        }
        onClose();
        return;
      }
      if (row.kind === "palette") {
        try {
          row.item.run();
        } catch (error) {
          console.warn("[dsh-workspace-plus] search palette item failed", error);
        }
        onClose();
        return;
      }
      if (row.kind === "hit") {
        const target = byId.get(row.hit.sessionId);
        if (target && target.archived === true) {
          blockArchived(row.hit.sessionId);
          return;
        }
        if (typeof onJump === "function") onJump(row.hit.sessionId, row.hit, query);
        else onOpen(row.hit.sessionId);
        onClose();
        return;
      }
      if (row.candidate.archived === true) {
        blockArchived(row.candidate.id);
        return;
      }
      onOpen(row.candidate.id);
      onClose();
    };
    const activateHovered = () => {
      if (typeof document === "undefined" || typeof document.querySelector !== "function") return false;
      let hovered = null;
      try {
        hovered = document.querySelector(".bw-search-row:hover");
      } catch {
        hovered = null;
      }
      if (hovered === null) return false;
      const rawIndex = hovered.getAttribute("data-row-index");
      const index = rawIndex === null ? NaN : Number(rawIndex);
      if (Number.isInteger(index)) {
        activate(index);
        return true;
      }
      const sessionId = hovered.getAttribute("data-session-id");
      if (sessionId === null) return false;
      const fallback = display.findIndex((row) => row.kind === "session" ? row.candidate.id === sessionId : row.kind === "hit" ? row.hit.sessionId === sessionId : false);
      if (fallback < 0) return false;
      activate(fallback);
      return true;
    };
    const onKeyDown = (event) => {
      const target = event && event.target;
      if (target && typeof target.getAttribute === "function" && target.getAttribute("data-search-control") === "true" && event.key !== "Escape") return;
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key === "Tab" && showTabs) {
        event.preventDefault();
        const delta = event.shiftKey ? -1 : 1;
        setTab((current) => {
          const cur = availableTabs.includes(current) ? current : "all";
          const idx = availableTabs.indexOf(cur);
          return availableTabs[(idx + delta + availableTabs.length) % availableTabs.length];
        });
        setActive(0);
        return;
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setKeyboardNav(true);
        setActive((index) => display.length === 0 ? 0 : (index + 1) % display.length);
        return;
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setKeyboardNav(true);
        setActive((index) => display.length === 0 ? 0 : (index - 1 + display.length) % display.length);
        return;
      }
      if (event.key === "Enter") {
        const closest = target && typeof target.closest === "function" ? target : null;
        const focusedRow = closest === null ? null : closest.closest("[data-row-index]");
        if (focusedRow !== null) {
          const index = Number(focusedRow.getAttribute("data-row-index"));
          if (Number.isInteger(index)) {
            event.preventDefault();
            activate(index);
            return;
          }
        }
        if (closest !== null && closest.closest(".bw-search-group-head") !== null) return;
        event.preventDefault();
        if (keyboardNav || !activateHovered()) activate(active);
        return;
      }
      if ((event.ctrlKey || event.metaKey) && /^[1-9]$/.test(event.key)) {
        event.preventDefault();
        activate(Number(event.key) - 1);
      }
    };
    if (!open) return null;
    const pending = remote.status === "loading";
    const empty = display.length === 0;
    const statusText = trimmed === "" ? "" : pending ? slow ? t("search.indexing") : t("search.pending") : remote.hasMore || grouped.hasMore || localHasMore ? t("search.hasMore", { n: cappedLimit }) : "";
    const keycaps = (keys) => keys && keys.length > 0 ? E(
      "span",
      { className: "bw-search-keys", "aria-hidden": "true" },
      ...keys.filter((k) => k !== "+").map((k, idx) => E("kbd", { key: idx, className: "bw-search-key" }, k))
    ) : null;
    const rowElement = (row, index) => {
      const selected = index === active;
      const base = {
        key: row.kind === "command" ? "cmd-" + row.command.id : row.kind === "palette" ? "pal-" + row.item.id : row.kind === "session" ? "s-" + row.candidate.id : row.hit.id,
        id: "bw-search-opt-" + index,
        type: "button",
        role: "option",
        "aria-selected": selected,
        "data-row-index": index,
        className: cls("bw-search-row", selected && "bw-search-row-active"),
        onClick: () => activate(index)
      };
      if (row.kind === "command") {
        return E(
          "button",
          {
            ...base,
            "data-search-command": row.command.id,
            className: cls("bw-search-row", "bw-search-command", selected && "bw-search-row-active")
          },
          E("span", { className: "bw-search-command-icon" }, icon("IconSettingsOutline16", 14)),
          E("span", { className: "bw-search-row-title" }, row.command.label),
          row.command.hint ? E("span", { className: "bw-search-command-hint" }, row.command.hint) : null,
          keycaps(row.command.keys)
        );
      }
      if (row.kind === "palette") {
        const iconName = row.item.category === "project" ? "IconFolderOpenOutline16" : row.item.category === "plugin" ? "IconPersonalizationOutline16" : row.item.category === "skill" ? "IconListPenOutline16" : "IconSettingsOutline16";
        return E(
          "button",
          {
            ...base,
            "data-search-palette": row.item.id,
            "data-search-category": row.item.category,
            className: cls("bw-search-row", "bw-search-palette-row", selected && "bw-search-row-active")
          },
          E("span", { className: "bw-search-command-icon" }, icon(iconName, 14)),
          E(
            "span",
            { className: "bw-search-row-main" },
            E("span", { className: "bw-search-row-title", title: row.item.title }, row.item.title),
            row.item.detail ? E("span", { className: "bw-search-row-snippet", title: row.item.detail }, row.item.detail) : null
          ),
          keycaps(row.item.keys)
        );
      }
      if (row.kind === "session") {
        const archived = row.candidate.archived === true;
        const current = row.candidate.isCurrent === true;
        const status = !archived ? row.candidate.status : void 0;
        const showRestore = archived && mayUnarchive(row.candidate.id);
        const wsLabel = row.candidate.workspace || row.candidate.cwdLeaf || "";
        return E(
          "button",
          {
            ...base,
            "data-session-id": row.candidate.id,
            "data-archived": archived ? "true" : void 0,
            "aria-current": current ? "true" : void 0,
            "aria-description": archived ? t("search.archivedNotOpenable") : void 0,
            className: cls("bw-search-row", selected && "bw-search-row-active", archived && "bw-search-row-archived", current && "bw-search-row-current")
          },
          status ? E("span", { className: cls("bw-search-status-dot", "bw-search-status-" + status), "aria-hidden": "true" }) : null,
          E(
            "span",
            { className: "bw-search-row-main" },
            E("span", { className: "bw-search-row-title", title: row.candidate.title }, row.candidate.title)
          ),
          current ? E("span", { className: "bw-search-current-badge" }, t("search.current")) : null,
          archived ? E("span", { className: "bw-search-archived-badge" }, t("search.archived")) : null,
          showRestore ? E("span", {
            role: "button",
            tabIndex: 0,
            className: "bw-search-unarchive",
            "data-search-unarchive": row.candidate.id,
            "data-search-control": "true",
            "aria-label": t("search.unarchive"),
            title: t("search.unarchive"),
            onMouseDown: (event) => {
              if (event && typeof event.stopPropagation === "function") event.stopPropagation();
            },
            onClick: (event) => triggerUnarchive(row.candidate.id, event),
            onKeyDown: (event) => {
              if (event.key === "Enter" || event.key === " ") triggerUnarchive(row.candidate.id, event);
            }
          }, t("search.unarchive")) : null,
          wsLabel ? E("span", { className: "bw-search-row-ws", title: row.candidate.workspaceFull || wsLabel }, wsLabel) : null,
          index < 9 && !archived ? E("span", { className: "bw-search-row-idx", "aria-hidden": "true" }, "\u2303" + (index + 1)) : null
        );
      }
      const time = row.hit.time > 0 ? new Date(row.hit.time).toLocaleDateString() : "";
      const roleLabel = row.hit.role === "user" ? t("search.role.user") : row.hit.role === "assistant" ? t("search.role.assistant") : "";
      return E(
        "button",
        {
          ...base,
          "data-session-id": row.hit.sessionId,
          className: cls("bw-search-row", "bw-search-hit-row", row.nested && "bw-search-hit-row-sub", selected && "bw-search-row-active")
        },
        roleLabel !== "" ? E("span", { className: "bw-search-hit-role" }, roleLabel) : null,
        E(
          "span",
          { className: "bw-search-hit-text" },
          ...row.hit.parts.map((part, partIndex) => part.mark ? E("mark", { key: partIndex, className: "bw-search-mark" }, part.text) : part.text)
        ),
        time !== "" ? E("span", { className: "bw-search-hit-time" }, time) : null
      );
    };
    return E(
      "div",
      {
        className: "bw-search-overlay",
        onMouseDown: () => onClose(),
        onKeyDown
      },
      E(
        "div",
        {
          className: "bw-search-panel",
          role: "dialog",
          "aria-modal": "true",
          "aria-label": t("search.label"),
          onMouseDown: (event) => event.stopPropagation()
        },
        E(
          "div",
          { className: "bw-search-field" },
          icon("IconSearchOutline16", 16),
          E("input", {
            ref: inputRef,
            className: "bw-search-input",
            type: "text",
            role: "combobox",
            "aria-expanded": "true",
            "aria-controls": "bw-search-listbox",
            "aria-autocomplete": "list",
            "aria-activedescendant": display.length > 0 && active < display.length ? "bw-search-opt-" + active : void 0,
            value: query,
            placeholder: t("search.placeholder"),
            "aria-label": t("search.label"),
            autoComplete: "off",
            spellCheck: false,
            onChange: (event) => setQuery(sanitizeQuery(event.target.value)),
            onCompositionStart: () => setComposing(true),
            onCompositionEnd: (event) => {
              setComposing(false);
              setQuery(sanitizeQuery(event.target.value));
            }
          }),
          query !== "" ? E("button", {
            type: "button",
            className: "bw-search-clear",
            "data-search-clear": "true",
            "data-search-control": "true",
            "aria-label": t("search.clear"),
            title: t("search.clear"),
            onClick: () => {
              setQuery("");
              const input = inputRef.current;
              if (input && typeof input.focus === "function") {
                try {
                  input.focus({ preventScroll: true });
                } catch {
                }
              }
            }
          }, "\xD7") : null,
          showContentSwitch ? E(
            "button",
            {
              type: "button",
              role: "switch",
              "aria-checked": contentOn,
              "aria-label": t("search.scope.title"),
              title: unavailable ? t("search.scope.unavailable") : t("search.scope.title"),
              disabled: unavailable,
              "data-search-control": "true",
              className: cls("bw-search-scope", contentOn && "bw-search-scope-on"),
              onClick: toggleContent
            },
            E("span", { className: "bw-search-scope-label" }, t("search.scope")),
            E(
              "span",
              { className: "bw-search-scope-track", "aria-hidden": "true" },
              E("span", { className: "bw-search-scope-thumb" })
            )
          ) : null,
          E(
            "button",
            {
              type: "button",
              className: cls("bw-search-info-btn", infoOpen && "bw-search-info-btn-active"),
              "data-search-control": "true",
              "data-search-info": "true",
              "aria-label": t("search.conflict.label"),
              "aria-expanded": infoOpen,
              title: t("search.conflict.tip"),
              onClick: () => setInfoOpen((prev) => !prev)
            },
            E(
              "svg",
              { width: 14, height: 14, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
              E("circle", { cx: 8, cy: 8, r: 6.2 }),
              E("path", { d: "M8 7.4v3.4" }),
              E("circle", { cx: 8, cy: 5.1, r: 0.6, fill: "currentColor", stroke: "none" })
            )
          )
        ),
        infoOpen ? E("div", { className: "bw-search-info-tip", role: "note" }, t("search.conflict.tip")) : null,
        showTabs ? E(
          "div",
          { className: "bw-search-tabs", role: "radiogroup", "aria-label": t("search.foot.tab") },
          ...availableTabs.map((tabId) => E("button", {
            key: tabId,
            type: "button",
            role: "radio",
            tabIndex: -1,
            "aria-checked": activeTab2 === tabId,
            "data-search-tab": tabId,
            "data-search-control": "true",
            className: cls("bw-search-tab", activeTab2 === tabId && "bw-search-tab-active"),
            onClick: () => {
              setTab(tabId);
              setActive(0);
              const input = inputRef.current;
              if (input && typeof input.focus === "function") {
                try {
                  input.focus({ preventScroll: true });
                } catch {
                }
              }
            }
          }, t("search.tab." + tabId)))
        ) : null,
        E(
          "div",
          {
            id: "bw-search-listbox",
            className: cls("bw-search-list", keyboardNav && "bw-search-list-keys"),
            role: "listbox",
            "aria-label": t("search.results"),
            // One guarded state clear after keyboard navigation; while keyboardNav is
            // false the handler is a no-op, so pointer movement stays render-free.
            onMouseMove: () => {
              if (keyboardNav) setKeyboardNav(false);
            }
          },
          nodes.length === 0 ? pending ? null : E("div", { className: "bw-search-empty" }, trimmed === "" ? t("search.emptyRecent") : t("search.empty")) : nodes.map((node, nodeIndex) => {
            if (node.kind === "section") {
              return E(
                "div",
                { key: "section-" + nodeIndex, className: "bw-search-section" },
                E("span", null, node.label),
                nodeIndex === 0 && statusText !== "" ? E("span", { className: "bw-search-status", role: "status" }, statusText) : nodeIndex === 0 ? null : null
              );
            }
            if (node.kind === "group") {
              const group = node.group;
              const archived = group.session.archived === true;
              const showRestore = archived && mayUnarchive(group.session.id);
              return E(
                "div",
                { key: "group-" + group.session.id, className: cls("bw-search-group", archived && "bw-search-group-archived") },
                E(
                  "button",
                  {
                    type: "button",
                    className: "bw-search-group-head",
                    "data-archived": archived ? "true" : void 0,
                    "aria-description": archived ? t("search.archivedNotOpenable") : void 0,
                    title: group.session.title,
                    onClick: () => {
                      if (archived) {
                        blockArchived(group.session.id);
                        return;
                      }
                      onOpen(group.session.id);
                      onClose();
                    }
                  },
                  E("span", { className: "bw-search-group-title" }, group.session.title),
                  archived ? E("span", { className: "bw-search-archived-badge" }, t("search.archived")) : null,
                  showRestore ? E("span", {
                    role: "button",
                    tabIndex: 0,
                    className: "bw-search-unarchive",
                    "data-search-unarchive": group.session.id,
                    "data-search-control": "true",
                    "aria-label": t("search.unarchive"),
                    title: t("search.unarchive"),
                    onMouseDown: (event) => {
                      if (event && typeof event.stopPropagation === "function") event.stopPropagation();
                    },
                    onClick: (event) => triggerUnarchive(group.session.id, event),
                    onKeyDown: (event) => {
                      if (event.key === "Enter" || event.key === " ") triggerUnarchive(group.session.id, event);
                    }
                  }, t("search.unarchive")) : null,
                  group.session.workspace ? E("span", { className: "bw-search-group-ws" }, group.session.workspace) : null,
                  E("span", { className: "bw-search-group-count" }, t("search.hitCount", { n: group.hits.length }))
                )
              );
            }
            return rowElement(node.row, node.index);
          }),
          // The status line lives in the first section header; when no section
          // exists (no results yet) keep it visible above the empty state.
          nodes.length === 0 && statusText !== "" ? E("div", { className: "bw-search-status bw-search-status-standalone", role: "status" }, statusText) : null
        ),
        archivedNotice ? E("div", { className: "bw-search-hint bw-search-archived-notice", role: "status" }, t("search.archivedNotOpenable")) : contentEnabled && sessionTabActive && typeof searchSessions === "function" && (unavailable || failure !== null) ? E("div", { className: "bw-search-hint", role: "note" }, unavailable ? t("search.scope.offlineHint") : t("search.failed", { reason: failure ?? "" })) : null,
        showTabs ? E(
          "div",
          { className: "bw-search-foot" },
          E("span", { className: "bw-search-foot-item" }, t("search.foot.close"), E("kbd", { className: "bw-search-key" }, "Esc")),
          E("span", { className: "bw-search-foot-item" }, t("search.foot.tab"), E("kbd", { className: "bw-search-key" }, "Tab")),
          E("span", { className: "bw-search-foot-item" }, t("search.foot.open"), E("kbd", { className: "bw-search-key" }, "\u21B5"))
        ) : null
      )
    );
  }
  function SearchOverlaySeat() {
    const host = useSearchHost();
    if (!host.open || host.t === null) return null;
    const t = host.t;
    return E(SearchOverlay, {
      open: true,
      candidates: host.candidates,
      limit: host.limit,
      searchSessions: host.searchSessions,
      contentEnabled: host.contentEnabled,
      onContentToggle: host.setContentEnabled,
      commands: host.commands,
      paletteItems: host.paletteItems,
      quickActions: host.quickActions,
      onOpen: (sessionId) => {
        if (host.openSession) host.openSession(sessionId);
      },
      onJump: host.onJump,
      onUnarchive: host.onUnarchive,
      canUnarchive: host.canUnarchive,
      onArchivedNotice: host.onArchivedNotice,
      onClose: () => searchHost.hide(),
      t
    });
  }

  // src/client/ui/search-jump.ts
  var normalizeText = (text) => text.replace(/\s+/g, "").toLowerCase();
  var needleOf = (query) => normalizeText(String(query || "").replace(/[\u0001\u0002…]/g, ""));
  var FLASH_CLASS = "bw-hit-flash";
  var FLASH_MS = 2400;
  function scrollParentOf(node) {
    let current = node;
    while (current !== null) {
      if (typeof HTMLElement !== "undefined" && current instanceof HTMLElement) {
        const style = typeof getComputedStyle === "function" ? getComputedStyle(current) : null;
        const overflow = style ? style.overflowY : "";
        if ((overflow === "auto" || overflow === "scroll") && current.scrollHeight > current.clientHeight) return current;
      }
      current = current.parentElement;
    }
    return null;
  }
  function anchorOf(node) {
    const anchor = typeof node.closest === "function" ? node.closest("[data-chat-anchor-key]") : null;
    return anchor || node;
  }
  function isRendered(element) {
    if (typeof element.getClientRects !== "function") return true;
    return element.getClientRects().length > 0;
  }
  function pickChatFlow() {
    const nodes = Array.from(document.querySelectorAll("[data-chat-flow]"));
    const visible = nodes.filter((node) => node.closest("[data-step-process-body]") === null && isRendered(node));
    return visible[0] ?? nodes[0] ?? null;
  }
  function scanRoot(root, needle, scope) {
    const anchors = root.querySelectorAll("[data-chat-anchor-key]");
    for (const anchor of Array.from(anchors)) {
      if (scope !== null && !scope.contains(anchor)) continue;
      if (anchor.hasAttribute("hidden") || anchor.closest("[hidden]") !== null) continue;
      if (!isRendered(anchor)) continue;
      if (normalizeText(anchor.textContent || "").includes(needle)) return anchor;
    }
    return null;
  }
  function scanRootBySeq(root, seq, scope) {
    if (!Number.isInteger(seq) || seq <= 0) return null;
    const seqStr = String(seq);
    const anchors = root.querySelectorAll("[data-chat-anchor-key], [data-seq]");
    for (const anchor of Array.from(anchors)) {
      if (scope !== null && !scope.contains(anchor)) continue;
      if (anchor.hasAttribute("hidden") || anchor.closest("[hidden]") !== null) continue;
      if (!isRendered(anchor)) continue;
      if (anchor.getAttribute("data-seq") === seqStr) return anchor;
      const key = anchor.getAttribute("data-chat-anchor-key") || "";
      if (key === seqStr || key.endsWith(":" + seqStr) || key.endsWith("-" + seqStr)) return anchor;
    }
    return null;
  }
  async function locateAndFlash(query, options = {}) {
    if (typeof document === "undefined") return false;
    const needle = needleOf(query);
    const seq = typeof options.seq === "number" && Number.isInteger(options.seq) && options.seq > 0 ? options.seq : 0;
    if (needle === "" && seq === 0) return false;
    const attempts = Math.max(1, options.attempts ?? 3);
    const delay = Math.max(0, options.delayMs ?? 320);
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    for (let attempt = 0; attempt < attempts; attempt += 1) {
      const flow = pickChatFlow();
      const scroller = flow === null ? null : scrollParentOf(flow);
      const scope = scroller !== null ? scroller : flow;
      let match = flow === null ? null : (seq > 0 ? scanRootBySeq(document, seq, scope) : null) ?? (needle !== "" ? scanRoot(document, needle, scope) : null);
      if (match === null && scroller !== null && attempt > 0) {
        try {
          scroller.scrollTop = 0;
        } catch {
        }
        await wait(delay);
        match = (seq > 0 ? scanRootBySeq(document, seq, scroller) : null) ?? (needle !== "" ? scanRoot(document, needle, scroller) : null);
      }
      if (match !== null) {
        const anchor = anchorOf(match);
        try {
          anchor.scrollIntoView({ block: "center", behavior: "smooth" });
        } catch {
        }
        anchor.classList.add(FLASH_CLASS);
        setTimeout(() => {
          try {
            anchor.classList.remove(FLASH_CLASS);
          } catch {
          }
        }, FLASH_MS);
        return true;
      }
      if (attempt + 1 < attempts) await wait(delay);
    }
    return false;
  }

  // src/client/menu-host.ts
  var emptyHost = {
    rowOf: null,
    hasWorkspace: null,
    groups: [],
    sectionOf: null,
    assignSection: null,
    deleteAvailable: false,
    deleting: false,
    checkDelete: null,
    copyText: null,
    openDirectory: null,
    openSession: null,
    openDialog: null,
    openCustomize: null,
    fail: null,
    refreshPage: null,
    t: null
  };
  var currentHost = emptyHost;
  var sessionMenuBridge = {
    state: () => currentHost,
    publish(next) {
      currentHost = next;
    }
  };

  // src/client/tabs.ts
  var MAX_TABS = 50;
  var STORAGE_KEY = "dsh.betterWorkspace.tabs.v1";
  var tabIdOf = (value) => value === void 0 || value === null ? "" : String(value);
  function normalizeTabs(value) {
    const list = [];
    const seen = /* @__PURE__ */ new Set();
    for (const entry of Array.isArray(value) ? value : []) {
      const id = tabIdOf(entry);
      if (!id || seen.has(id)) continue;
      seen.add(id);
      list.push(id);
      if (list.length >= MAX_TABS) break;
    }
    return list;
  }
  var SWITCH_INTENT_TTL_MS = 1e4;
  var switchIntentAt = 0;
  function markWorkspaceSwitch() {
    switchIntentAt = Date.now();
  }
  function takeWorkspaceSwitch() {
    const at = switchIntentAt;
    if (at === 0) return false;
    switchIntentAt = 0;
    return Date.now() - at <= SWITCH_INTENT_TTL_MS;
  }
  function clearWorkspaceSwitch() {
    switchIntentAt = 0;
  }
  var syncedSession = null;
  function reportSyncedSession(value) {
    const previous = syncedSession;
    const next = tabIdOf(value) || null;
    if (next !== null) syncedSession = next;
    return previous;
  }
  function openTab(tabs, sessionId) {
    const id = tabIdOf(sessionId);
    const list = normalizeTabs(tabs);
    if (!id || list.includes(id)) return list;
    list.push(id);
    return trimToCap(list);
  }
  function trimToCap(list) {
    if (list.length <= MAX_TABS) return list;
    let extra = list.length - MAX_TABS;
    for (let at = 0; at < list.length && extra > 0; ) {
      if (isTabPinned(list[at])) {
        at += 1;
        continue;
      }
      list.splice(at, 1);
      extra -= 1;
    }
    return extra > 0 ? list.slice(list.length - MAX_TABS) : list;
  }
  function replaceTab(tabs, previousId, nextId) {
    const prev = tabIdOf(previousId);
    const next = tabIdOf(nextId);
    const list = normalizeTabs(tabs);
    if (!next) return list;
    if (!list.length) return [next];
    if (prev && isTabPinned(prev)) return openTab(list, next);
    const at = prev ? list.indexOf(prev) : -1;
    if (at < 0) return list.includes(next) ? list : openTab(list, next);
    if (list.includes(next)) return list.filter((id) => id !== prev);
    const copy = list.slice();
    copy[at] = next;
    return copy;
  }
  function tabsForClick(tabs, activeId, clickedId, options = {}) {
    const opensTab = options.newTabOnClick !== false !== (options.shift === true);
    if (!opensTab) return replaceTab(tabs, activeId, clickedId);
    const list = normalizeTabs(tabs);
    const active = tabIdOf(activeId);
    return openTab(list.length === 0 && active ? [active] : list, clickedId);
  }
  function reconcileTabs(tabs, currentId, previousId, options = {}) {
    const current = tabIdOf(currentId);
    if (!current) return normalizeTabs(tabs);
    const isBlank = typeof options.isBlank === "function" ? options.isBlank : () => false;
    const isArchived = typeof options.isArchived === "function" ? options.isArchived : () => false;
    const kept = normalizeTabs(tabs).filter((id) => !isArchived(id));
    if (kept.includes(current)) return kept;
    const previous = tabIdOf(previousId);
    if (options.workspaceSwitch === true) return replaceTab(kept, previous, current);
    if (isBlank(current) || previous !== "" && isBlank(previous)) return openTab(kept, current);
    return replaceTab(kept, previous, current);
  }
  function moveTab(tabs, fromId, toId) {
    const from = tabIdOf(fromId);
    const to = tabIdOf(toId);
    const list = normalizeTabs(tabs);
    const at = list.indexOf(from);
    const target = list.indexOf(to);
    if (at < 0 || target < 0 || at === target) return list;
    const copy = list.slice();
    const [moved] = copy.splice(at, 1);
    copy.splice(Math.min(target, copy.length), 0, moved);
    return copy;
  }
  function scrollDeltaFor(container, item, pad = 6) {
    const left = Number(container.left);
    const right = Number(container.right);
    const itemLeft = Number(item.left);
    const itemRight = Number(item.right);
    if (!Number.isFinite(left) || !Number.isFinite(right) || !Number.isFinite(itemLeft) || !Number.isFinite(itemRight)) return 0;
    if (itemLeft < left + pad) return itemLeft - left - pad;
    if (itemRight > right - pad) return itemRight - right + pad;
    return 0;
  }
  function stripFillWidth(limitLeft, barLeft, headerWidth, minimum = 220, reserve = 40) {
    const limit = Number(limitLeft);
    const left = Number(barLeft);
    const header = Number(headerWidth);
    if (!Number.isFinite(limit) || !Number.isFinite(left) || limit <= left) return 0;
    const cap = Number.isFinite(header) && header > 0 ? header - Math.max(40, reserve) : limit - left;
    const width = Math.round(Math.min(limit - left - 12, cap));
    return width >= minimum ? width : 0;
  }
  function closeTab(tabs, sessionId, activeSessionId) {
    const id = tabIdOf(sessionId);
    const list = normalizeTabs(tabs);
    const at = list.indexOf(id);
    if (at < 0 || isTabPinned(id)) return { tabs: list, next: null };
    const rest = list.filter((entry) => entry !== id);
    const wasActive = tabIdOf(activeSessionId) === id;
    const next = wasActive ? rest[Math.min(at, rest.length - 1)] || null : null;
    return { tabs: rest, next };
  }
  function closeOtherTabs(tabs, keepId) {
    const keep = tabIdOf(keepId);
    return normalizeTabs(tabs).filter((id) => id === keep || isTabPinned(id));
  }
  function closeHistoryTabs(tabs, activeId) {
    const list = normalizeTabs(tabs);
    const at = list.indexOf(tabIdOf(activeId));
    if (at <= 0) return list;
    return list.filter((id, index) => index >= at || isTabPinned(id));
  }
  function forgetTab(sessionId) {
    const id = tabIdOf(sessionId);
    const list = normalizeTabs(tabList);
    if (!id) return { tabs: list, next: null };
    if (pinnedList.includes(id)) {
      pinnedList = pinnedList.filter((entry) => entry !== id);
      persistPinned();
    }
    const at = list.indexOf(id);
    if (at < 0) return { tabs: list, next: null };
    const rest = list.filter((entry) => entry !== id);
    const wasActive = tabIdOf(activeTab) === id;
    const next = wasActive ? rest[Math.min(at, rest.length - 1)] || null : null;
    if (wasActive) setActiveTab(next);
    return { tabs: rest, next };
  }
  function loadTabs() {
    try {
      const raw = globalThis.localStorage ? globalThis.localStorage.getItem(STORAGE_KEY) : null;
      return raw ? normalizeTabs(JSON.parse(raw)) : [];
    } catch {
      return [];
    }
  }
  var PINNED_KEY = "dsh.betterWorkspace.tabs.pinned.v1";
  function loadPinned() {
    try {
      const raw = globalThis.localStorage ? globalThis.localStorage.getItem(PINNED_KEY) : null;
      return raw ? normalizeTabs(JSON.parse(raw)) : [];
    } catch {
      return [];
    }
  }
  function persistPinned() {
    try {
      if (globalThis.localStorage) globalThis.localStorage.setItem(PINNED_KEY, JSON.stringify(pinnedList));
    } catch {
    }
  }
  var tabList = loadTabs();
  var pinnedList = loadPinned();
  var activeTab = null;
  var listeners2 = /* @__PURE__ */ new Set();
  function tabsSnapshot() {
    return tabList.slice();
  }
  function tabsActive() {
    return activeTab;
  }
  function notify() {
    for (const listener of [...listeners2]) {
      try {
        listener();
      } catch {
      }
    }
  }
  function setActiveTab(value) {
    const next = tabIdOf(value) || null;
    if (next === activeTab) return activeTab;
    activeTab = next;
    notify();
    return activeTab;
  }
  function isTabPinned(value) {
    const id = tabIdOf(value);
    return id !== "" && pinnedList.includes(id);
  }
  function pinnedTabsSnapshot() {
    return pinnedList.slice();
  }
  function setTabPinned(value, pinned) {
    const id = tabIdOf(value);
    if (!id) return pinnedList.slice();
    if (pinned === pinnedList.includes(id)) return pinnedList.slice();
    pinnedList = pinned ? [...pinnedList, id] : pinnedList.filter((entry) => entry !== id);
    persistPinned();
    notify();
    return pinnedList.slice();
  }
  function saveTabs(value) {
    const next = normalizeTabs(value);
    const same = next.length === tabList.length && next.every((id, index) => id === tabList[index]);
    tabList = next;
    if (!same) {
      try {
        if (globalThis.localStorage) globalThis.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
      }
      const alive = new Set(next);
      if (pinnedList.some((id) => !alive.has(id))) {
        pinnedList = pinnedList.filter((id) => alive.has(id));
        persistPinned();
      }
      notify();
    }
    return tabList.slice();
  }
  function subscribeTabs(listener) {
    listeners2.add(listener);
    return () => {
      listeners2.delete(listener);
    };
  }

  // src/client/session-menu.ts
  var SESSION_MENU_ORDER = 700;
  var SESSION_MENU_ID = "workspace-plus.session";
  var SESSION_MENU_ICONS = [
    { key: "bw-menu.group", render: () => icon("IconListPenOutline16", 14) },
    { key: "bw-menu.check", render: () => CheckIcon16({ size: 14 }) },
    { key: "bw-menu.blank", render: () => null },
    { key: "bw-menu.trash", render: () => icon("IconTrashOutline16", 14) },
    { key: "bw-menu.folder", render: () => icon("IconFolderOpenOutline16", 14) },
    { key: "bw-menu.copy", render: () => icon("IconCopyOutline16", 14) },
    { key: "bw-menu.style", render: () => icon("IconPersonalizationOutline16", 14) },
    { key: "bw-menu.refresh", render: () => icon("IconRefreshOutline16", 14) },
    { key: "bw-menu.plus", render: () => icon("IconPlusOutline16", 14) },
    { key: "bw-menu.pin", render: () => PinIcon16({ size: 14 }) },
    { key: "bw-menu.tabs", render: () => icon("IconPanelLeftOutline16", 14) },
    { key: "bw-menu.close", render: () => icon("IconCloseOutline16", 14) }
  ];
  var checkIcon = (on) => ({ key: on ? "bw-menu.check" : "bw-menu.blank" });
  function sectionActions(host, sessionId) {
    const t = host.t;
    if (t === null) return [];
    const raw = host.sectionOf === null ? null : host.sectionOf(sessionId);
    const follows = raw === null && host.hasWorkspace !== null && host.hasWorkspace(sessionId);
    const current = follows ? null : raw === null ? "" : raw;
    const actions = host.groups.map((group) => ({
      id: "group:" + group.id,
      label: group.name,
      icon: checkIcon(current === group.id),
      run: () => {
        if (host.assignSection !== null) host.assignSection(sessionId, group.id);
      }
    }));
    actions.push({
      id: "group:",
      label: t("wgroup.unassigned"),
      icon: checkIcon(current === ""),
      run: () => {
        if (host.assignSection !== null) host.assignSection(sessionId, "");
      }
    });
    if (host.hasWorkspace !== null && host.hasWorkspace(sessionId)) {
      actions.push({
        id: "group:follow",
        label: t("wgroup.followWorkspace"),
        icon: checkIcon(follows),
        run: () => {
          if (host.assignSection !== null) host.assignSection(sessionId, null);
        }
      });
    }
    actions.push({
      id: "group:new",
      label: t("wgroup.new"),
      icon: { key: "bw-menu.plus" },
      separatorBefore: true,
      run: () => {
        if (host.openDialog !== null) host.openDialog({ kind: "wgroup-new", sessionId });
      }
    });
    return actions;
  }
  function tabActions(host, sessionId) {
    const t = host.t;
    if (t === null || host.openSession === null) return null;
    const open = tabsSnapshot();
    if (!open.includes(sessionId)) return null;
    const pinned = isTabPinned(sessionId);
    const land = (next) => {
      if (next === null || next === "" || host.openSession === null) return;
      try {
        host.openSession(next);
      } catch (error) {
        if (host.fail !== null) host.fail(error);
      }
    };
    const others = closeOtherTabs(open, sessionId);
    const history = closeHistoryTabs(open, tabsActive());
    return [
      {
        id: "tabs:pin",
        label: pinned ? t("tabs.unpin") : t("tabs.pin"),
        icon: { key: "bw-menu.pin" },
        run: () => {
          setTabPinned(sessionId, !pinned);
        }
      },
      {
        id: "tabs:close",
        label: t("tabs.close"),
        icon: { key: "bw-menu.close" },
        disabled: pinned,
        run: () => {
          const result = closeTab(tabsSnapshot(), sessionId, tabsActive());
          saveTabs(result.tabs);
          land(result.next);
        }
      },
      {
        id: "tabs:close-others",
        label: t("tabs.closeOthers"),
        disabled: others.length === open.length,
        run: () => {
          const active = tabsActive();
          saveTabs(closeOtherTabs(tabsSnapshot(), sessionId));
          if (active !== sessionId && (active === null || !others.includes(active))) land(sessionId);
        }
      },
      {
        id: "tabs:close-history",
        label: t("tabs.closeHistory"),
        disabled: history.length === open.length,
        run: () => {
          saveTabs(closeHistoryTabs(tabsSnapshot(), tabsActive()));
        }
      }
    ];
  }
  function buildSessionMenuActions(host, target, deleteAvailable) {
    const t = host.t;
    if (t === null || host.rowOf === null) return [];
    const found = host.rowOf(target.sessionId);
    const row = found === null ? { id: target.sessionId, title: target.displayTitle, leaf: target.displayTitle, cwd: "", blank: false, archived: false } : found;
    const title = target.displayTitle !== "" ? target.displayTitle : row.title || row.leaf;
    const actions = [];
    if (host.sectionOf !== null && host.assignSection !== null) {
      actions.push({ id: "group", label: t("wgroup.menu"), icon: { key: "bw-menu.group" }, children: sectionActions(host, target.sessionId) });
    }
    actions.push({
      id: "delete",
      label: t("menu.deleteSession"),
      icon: { key: "bw-menu.trash" },
      danger: true,
      separatorBefore: true,
      disabled: !deleteAvailable || row.blank === true || host.deleting,
      run: () => {
        if (host.openDialog !== null) host.openDialog({ kind: "sess-delete", session: row });
      }
    });
    const cwd = typeof row.cwd === "string" ? row.cwd : "";
    actions.push({
      id: "open-directory",
      label: t("menu.openDirectory"),
      icon: { key: "bw-menu.folder" },
      disabled: cwd === "" || host.openDirectory === null,
      run: () => {
        if (host.openDirectory === null) return;
        try {
          Promise.resolve(host.openDirectory(cwd)).catch((error) => {
            if (host.fail !== null) host.fail(error);
          });
        } catch (error) {
          if (host.fail !== null) host.fail(error);
        }
      }
    });
    actions.push({
      id: "copy-directory",
      label: t("menu.copyDirectory"),
      icon: { key: "bw-menu.copy" },
      disabled: cwd === "" || host.copyText === null,
      run: () => {
        if (host.copyText !== null) host.copyText(cwd, "copy.directory.done");
      }
    });
    actions.push({
      id: "customize",
      label: t("custom.title"),
      icon: { key: "bw-menu.style" },
      separatorBefore: true,
      run: () => {
        if (host.openCustomize !== null) host.openCustomize({ kind: "session", entryKey: "session:" + target.sessionId, name: title });
      }
    });
    actions.push({
      id: "refresh",
      label: t("menu.refresh"),
      icon: { key: "bw-menu.refresh" },
      disabled: host.refreshPage === null,
      run: () => {
        if (host.refreshPage !== null) host.refreshPage();
      }
    });
    const tabs = tabActions(host, target.sessionId);
    if (tabs !== null) {
      actions.push({
        id: "tabs",
        label: t("tabs.manage"),
        icon: { key: "bw-menu.tabs" },
        separatorBefore: true,
        children: tabs
      });
    }
    return actions;
  }
  function registerSessionMenu(ctx, slots) {
    const menus = ctx.contextMenus;
    if (menus === void 0 || typeof menus.register !== "function") return;
    try {
      slots.inject("contextMenu.icon", function* () {
        for (const entry of SESSION_MENU_ICONS) {
          yield slots.register({ name: "contextMenu.icon", key: entry.key }, entry.render);
        }
      });
    } catch (error) {
      console.warn("[dsh-workspace-plus] context-menu icons unavailable", error);
    }
    try {
      ctx.effect(() => menus.register({
        id: SESSION_MENU_ID,
        target: "session",
        order: SESSION_MENU_ORDER,
        resolve: (target) => {
          const host = sessionMenuBridge.state();
          if (typeof host.checkDelete !== "function") {
            return buildSessionMenuActions(host, target, host.deleteAvailable);
          }
          return host.checkDelete().then(
            (available) => buildSessionMenuActions(sessionMenuBridge.state(), target, available === true),
            () => buildSessionMenuActions(sessionMenuBridge.state(), target, false)
          );
        }
      }), "better-workspace: session menu");
    } catch (error) {
      console.warn("[dsh-workspace-plus] session menu contribution failed", error);
    }
  }

  // src/client/core/picker.ts
  var isBrowseOnlyPicker = (reason) => {
    const message = reason instanceof Error ? reason.message : String(reason);
    return /needs the native capability/i.test(message) && /serves\s+["']?browse["']?/i.test(message);
  };
  var browseFailureText = (reason) => {
    if (reason !== null && typeof reason === "object" && "rpcError" in reason) {
      const rpcError = reason.rpcError;
      if (rpcError !== null && typeof rpcError === "object" && "message" in rpcError) {
        const message = rpcError.message;
        if (typeof message === "string" && message !== "") return message;
      }
    }
    return reason instanceof Error ? reason.message : String(reason);
  };
  var DIRECTORY_FLOW_HOLE = "sidebar.workspaces.directoryFlow";
  function createOfficialFlowReader(entriesOf, options = {}) {
    const hole = options.hole || DIRECTORY_FLOW_HOLE;
    const faces = /* @__PURE__ */ new WeakMap();
    return () => {
      let list;
      try {
        list = entriesOf(hole);
      } catch {
        return null;
      }
      if (!Array.isArray(list)) return null;
      for (const candidate of list) {
        if (candidate === null || typeof candidate !== "object") continue;
        const entry = candidate;
        if (typeof entry.component !== "function" || typeof entry.inject !== "function") continue;
        const cached = faces.get(entry);
        if (cached !== void 0) return cached;
        let face;
        try {
          face = entry.inject();
        } catch {
          continue;
        }
        if (face === null || typeof face !== "object") continue;
        const flow = { component: entry.component, face };
        faces.set(entry, flow);
        return flow;
      }
      return null;
    };
  }

  // src/client/ui/tooltip.ts
  var TIP_EDGE = 12;
  var TIP_TICK_MS = 120;
  var pointInRect = (rect, point) => !!rect && !!point && point.x >= rect.left && point.x <= rect.right && point.y >= rect.top && point.y <= rect.bottom;
  var placeTip = (anchor, size, viewport, gap = 8, prefer) => {
    if (prefer === "below") {
      const below2 = anchor.bottom + gap;
      const above2 = anchor.top - gap - size.height;
      const fitsBelow2 = below2 + size.height <= viewport.height - TIP_EDGE;
      const fitsAbove2 = above2 >= TIP_EDGE;
      if (!fitsBelow2 && fitsAbove2) {
        return { left: Math.max(TIP_EDGE, Math.min(anchor.left, viewport.width - TIP_EDGE - size.width)), top: above2, side: "top" };
      }
      const centred2 = anchor.left + anchor.width / 2 - size.width / 2;
      const x2 = Math.max(TIP_EDGE, Math.min(centred2, viewport.width - TIP_EDGE - size.width));
      return { left: x2, top: Math.max(TIP_EDGE, below2), side: "bottom" };
    }
    const top = Math.max(TIP_EDGE, Math.min(
      anchor.top + anchor.height / 2 - size.height / 2,
      Math.max(TIP_EDGE, viewport.height - TIP_EDGE - size.height)
    ));
    const right = anchor.right + gap;
    if (right + size.width <= viewport.width - TIP_EDGE) return { left: right, top, side: "right" };
    const left = anchor.left - gap - size.width;
    if (left >= TIP_EDGE) return { left, top, side: "left" };
    const centred = anchor.left + anchor.width / 2 - size.width / 2;
    const x = Math.max(TIP_EDGE, Math.min(centred, viewport.width - TIP_EDGE - size.width));
    const below = anchor.bottom + gap;
    const above = anchor.top - gap - size.height;
    const fitsBelow = below + size.height <= viewport.height - TIP_EDGE;
    const fitsAbove = above >= TIP_EDGE;
    const flipped = !fitsBelow && fitsAbove;
    return { left: x, top: flipped ? above : below, side: flipped ? "top" : "bottom" };
  };
  function useHoverTip(options) {
    const opts = options || {};
    const label = opts.label === void 0 ? null : opts.label;
    const content = opts.content === void 0 ? null : opts.content;
    const delayMs = opts.delayMs === void 0 ? 300 : opts.delayMs;
    const gap = opts.gap === void 0 ? 8 : opts.gap;
    const maxWidth = opts.maxWidth === void 0 ? 320 : opts.maxWidth;
    const prefer = opts.prefer;
    const onShow = opts.onShow;
    const anchorRef = React.useRef(null);
    const pointerRef = React.useRef(null);
    const timerRef = React.useRef(null);
    const bubbleRef = React.useRef(null);
    const hoverAwareRef = React.useRef(false);
    const openRef = React.useRef(false);
    const [anchor, setAnchor] = React.useState(null);
    const [size, setSize] = React.useState(null);
    const open = anchor !== null;
    const clearTimer = () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
    const hide = () => {
      clearTimer();
      pointerRef.current = null;
      openRef.current = false;
      setAnchor(null);
      setSize(null);
    };
    const measure = () => {
      const el = anchorRef.current;
      if (!el || el.isConnected === false) return null;
      const rect = el.getBoundingClientRect();
      return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom, width: rect.width, height: rect.height };
    };
    const show = () => {
      clearTimer();
      const rect = measure();
      if (!rect) return;
      setAnchor(rect);
      if (openRef.current) return;
      openRef.current = true;
      if (typeof onShow === "function") onShow();
    };
    const attach = {
      ref: anchorRef,
      onMouseEnter: (event) => {
        if (label === null && content === null) return;
        pointerRef.current = { x: event.clientX, y: event.clientY };
        clearTimer();
        if (delayMs > 0) timerRef.current = setTimeout(() => {
          timerRef.current = null;
          show();
        }, delayMs);
        else show();
      },
      onMouseLeave: () => hide()
    };
    React.useEffect(() => {
      if (!open) return void 0;
      const step = () => {
        const el = anchorRef.current;
        if (!el || el.isConnected === false) {
          hide();
          return;
        }
        if (typeof el.matches === "function") {
          if (el.matches(":hover")) hoverAwareRef.current = true;
          else if (hoverAwareRef.current) {
            hide();
            return;
          }
        }
        const point = pointerRef.current;
        if (!point) {
          hide();
          return;
        }
        const rect = el.getBoundingClientRect();
        if (!pointInRect({ left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom }, point)) {
          hide();
          return;
        }
        setAnchor((prev) => prev && prev.left === rect.left && prev.top === rect.top && prev.right === rect.right && prev.bottom === rect.bottom ? prev : { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom, width: rect.width, height: rect.height });
      };
      const onMove = (event) => {
        pointerRef.current = { x: event.clientX, y: event.clientY };
        step();
      };
      const onKey = (event) => {
        if (event.key === "Escape") hide();
      };
      const onVisibility = () => {
        if (document.visibilityState === "hidden") hide();
      };
      const onWindowOut = (event) => {
        if (!event.relatedTarget) hide();
      };
      const passive = { capture: true, passive: true };
      const tick = setInterval(step, TIP_TICK_MS);
      document.addEventListener("pointermove", onMove, passive);
      document.addEventListener("mousemove", onMove, passive);
      document.addEventListener("scroll", step, passive);
      document.addEventListener("mouseout", onWindowOut, passive);
      document.addEventListener("pointerdown", hide, true);
      document.addEventListener("pointercancel", hide, true);
      document.addEventListener("dragstart", hide, true);
      document.addEventListener("keydown", onKey, true);
      document.addEventListener("visibilitychange", onVisibility);
      document.addEventListener("mouseleave", hide, true);
      window.addEventListener("blur", hide);
      return () => {
        clearInterval(tick);
        document.removeEventListener("pointermove", onMove, passive);
        document.removeEventListener("mousemove", onMove, passive);
        document.removeEventListener("scroll", step, passive);
        document.removeEventListener("mouseout", onWindowOut, passive);
        document.removeEventListener("pointerdown", hide, true);
        document.removeEventListener("pointercancel", hide, true);
        document.removeEventListener("dragstart", hide, true);
        document.removeEventListener("keydown", onKey, true);
        document.removeEventListener("visibilitychange", onVisibility);
        document.removeEventListener("mouseleave", hide, true);
        window.removeEventListener("blur", hide);
      };
    }, [open]);
    const card = open && content !== null ? content() : null;
    const text = open && card === null && label !== null ? typeof label === "function" ? label() : String(label) : null;
    const tag = card !== null ? "div" : text !== null ? "span" : null;
    React.useEffect(() => {
      const el = bubbleRef.current;
      if (!tag || !el) return;
      let last = null;
      const measureBubble = () => {
        if (!openRef.current || bubbleRef.current !== el) return;
        const { width, height } = el.getBoundingClientRect();
        if (last && last.width === width && last.height === height) return;
        last = { width, height };
        setSize(last);
      };
      measureBubble();
      if (typeof ResizeObserver !== "function") return;
      const observer = new ResizeObserver(measureBubble);
      observer.observe(el);
      return () => observer.disconnect();
    }, [tag]);
    let bubble = null;
    if (tag) {
      const placement = anchor && size ? placeTip(anchor, size, { width: window.innerWidth, height: window.innerHeight }, gap, prefer) : { left: 0, top: 0, side: "bottom" };
      bubble = E(tag, {
        ref: bubbleRef,
        className: card === null ? "bw-tip" : "bw-tip bw-tip-card",
        "data-side": placement.side,
        role: "tooltip",
        style: { left: placement.left, top: placement.top, visibility: size ? "visible" : "hidden", maxWidth }
      }, card === null ? text : card);
    }
    return { attach, bubble };
  }

  // src/client/git-branch.ts
  var normalizeGitBranch = (value) => {
    const branch = String(value === null || value === void 0 ? "" : value).trim();
    return branch === "HEAD" ? "" : branch;
  };
  var BRANCH_TTL_MS = 3e4;
  var BRANCH_FAIL_COOLDOWN_MS = 3e4;
  var isAbsolutePath = (path) => path.startsWith("/") || /^[A-Za-z]:[\\/]/.test(path) || path.startsWith("\\\\");
  function createBranchCache(options) {
    const fetchBranches = options.fetchBranches;
    const now = typeof options.now === "function" ? options.now : () => Date.now();
    const ttlMs = typeof options.ttlMs === "number" ? options.ttlMs : BRANCH_TTL_MS;
    const failCooldownMs = typeof options.failCooldownMs === "number" ? options.failCooldownMs : BRANCH_FAIL_COOLDOWN_MS;
    const entries = /* @__PURE__ */ new Map();
    const inFlight = /* @__PURE__ */ new Set();
    const listeners3 = /* @__PURE__ */ new Set();
    const queued = /* @__PURE__ */ new Set();
    let flushScheduled = false;
    let disabled = false;
    let cooldownUntil = 0;
    const notify2 = () => {
      for (const listener of Array.from(listeners3)) listener();
    };
    const applyBatch = (batch, branches) => {
      const at = now();
      for (const path of batch) {
        const branch = branches && typeof branches === "object" ? normalizeGitBranch(branches[path]) : "";
        entries.set(path, { branch, at });
      }
      cooldownUntil = 0;
      notify2();
    };
    const flush = () => {
      flushScheduled = false;
      if (queued.size === 0) return;
      const batch = Array.from(queued);
      queued.clear();
      for (const path of batch) inFlight.add(path);
      fetchBranches(batch).then(
        (branches) => {
          for (const path of batch) inFlight.delete(path);
          applyBatch(batch, branches);
        },
        (reason) => {
          for (const path of batch) inFlight.delete(path);
          if (reason instanceof GitBranchRouteUnavailable) disabled = true;
          else cooldownUntil = now() + failCooldownMs;
        }
      );
    };
    const ensure = (paths) => {
      if (disabled) return;
      const at = now();
      if (at < cooldownUntil) return;
      for (const value of paths) {
        const path = typeof value === "string" ? value.trim() : "";
        if (path === "" || !isAbsolutePath(path)) continue;
        if (inFlight.has(path) || queued.has(path)) continue;
        const entry = entries.get(path);
        if (entry && at - entry.at < ttlMs) continue;
        queued.add(path);
      }
      if (queued.size === 0 || flushScheduled) return;
      flushScheduled = true;
      queueMicrotask(flush);
    };
    const branchOf = (path) => {
      const key = typeof path === "string" ? path.trim() : "";
      if (key === "") return "";
      const entry = entries.get(key);
      return entry ? entry.branch : "";
    };
    const subscribe = (listener) => {
      listeners3.add(listener);
      return () => {
        listeners3.delete(listener);
      };
    };
    return { branchOf, ensure, subscribe };
  }
  var branchCache = createBranchCache({ fetchBranches: requestGitBranches });

  // src/client/ui/branch.ts
  function useGitBranch(cwd) {
    const path = typeof cwd === "string" ? cwd.trim() : "";
    const [branch, setBranch] = React.useState(() => path === "" ? "" : branchCache.branchOf(path));
    React.useEffect(() => {
      if (path === "") {
        setBranch((previous) => previous === "" ? previous : "");
        return void 0;
      }
      const read = () => {
        const next = branchCache.branchOf(path);
        setBranch((previous) => previous === next ? previous : next);
      };
      read();
      const unsubscribe = branchCache.subscribe(read);
      branchCache.ensure([path]);
      return unsubscribe;
    }, [path]);
    return branch;
  }

  // src/client/rows.ts
  var STATE_ORDER = ["warning", "ongoing", "failed", "done"];
  var iconOf = (mode, expanded) => {
    if (!mode || mode === "none") return null;
    if (mode === "solid") return icon(expanded ? "IconFolderOpen16" : "IconFolderClose16");
    if (mode === "outline") return icon("IconFolderOpenOutline16");
    return icon(mode);
  };
  var colorToRgb = (hex) => {
    if (!hex) return null;
    const m = /^#?([0-9a-fA-F]{6})$/.exec(hex);
    if (!m) return null;
    const v = parseInt(m[1], 16);
    return [v >> 16 & 255, v >> 8 & 255, v & 255];
  };
  var rgbToHex = (r, g, b) => "#" + [r, g, b].map((n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0")).join("");
  function FolderRow({ node, depth, expanded, onToggle, onContextMenu, dropInto, dragEvents, custStyle, iconMode, emoji, pulse, counts, t }) {
    const total = countWorkspaces(node);
    const iconEl = emoji ? E("span", { className: "bw-emoji", "aria-hidden": true }, emoji) : iconOf(iconMode, expanded);
    const iconChild = pulse ? E(PulseGlow, { state: pulse }, iconEl || (typeof ui.StateDot === "function" ? E(ui.StateDot, { state: pulse, size: 10 }) : null)) : iconEl;
    return E(
      "div",
      {
        className: cls("bw-row", dropInto && "bw-drop-into"),
        "data-bw-context": "folder",
        style: { paddingLeft: 4 + depth * 12, ...custStyle || {}, ...pulse ? { "--bw-pulse-color": PULSE_COLORS[pulse] || PULSE_COLORS.ongoing } : null },
        onClick: onToggle,
        onContextMenu,
        role: "treeitem",
        "aria-expanded": expanded,
        ...dragEvents || {}
      },
      E("span", { className: cls("bw-chevron", expanded && "bw-chevron-open") }, icon("IconTriangleRightFill14", 14)),
      E("span", { className: "bw-row-icon" }, iconChild),
      // A row that already carries a custom label glow breathes in sync.
      E("span", { className: cls("bw-row-label", pulse && custStyle && custStyle.textShadow && "bw-pulse-text") }, node.name),
      E(StatePill, { counts, t }),
      total > 0 ? E("span", { className: "bw-row-count" }, String(total)) : null
    );
  }
  function WorkspaceGroupRow({ group, expanded, onToggle, onContextMenu, dropInto, dragEvents, counts, t }) {
    return E(
      "div",
      {
        className: cls("bw-workspace-group", dropInto && "bw-drop-into"),
        "data-bw-context": "workspace-group",
        role: "treeitem",
        "aria-expanded": group.id ? expanded : void 0,
        tabIndex: 0,
        onClick: onToggle,
        onContextMenu,
        onKeyDown: (event) => {
          if (onToggle && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            onToggle();
          }
        },
        ...dragEvents || {}
      },
      E("span", { className: "bw-row-label" }, group.name),
      t ? E(StatePill, { counts, t }) : null,
      group.id ? E("span", { className: cls("bw-workspace-group-chevron", expanded && "bw-workspace-group-chevron-open"), "aria-hidden": true }, icon("IconChevronRightOutline14", 14)) : null
    );
  }
  function WorkspaceRow({ workspace, depth, count, sessionsOpen, onToggle, onStart, onContextMenu, currentInside, dropHalf, dragEvents, custStyle, iconMode, emoji, pulse, counts, pinCount, pinned, archivedOverride, onTogglePin, badges, t }) {
    const iconEl = emoji ? E("span", { className: "bw-emoji", "aria-hidden": true }, emoji) : iconOf(iconMode, sessionsOpen);
    const showBadges = badges !== false;
    const iconChild = pulse ? E(PulseGlow, { state: pulse }, iconEl || (typeof ui.StateDot === "function" ? E(ui.StateDot, { state: pulse, size: 10 }) : null)) : iconEl;
    return E(
      "div",
      {
        className: cls("bw-row", currentInside && "bw-row-current", pinned && "bw-workspace-pinned", dropHalf === "before" && "bw-drop-before", dropHalf === "after" && "bw-drop-after"),
        "data-bw-context": "workspace",
        style: { paddingLeft: 6 + depth * 12, ...custStyle || {}, ...pulse ? { "--bw-pulse-color": PULSE_COLORS[pulse] || PULSE_COLORS.ongoing } : null },
        onClick: onToggle,
        onContextMenu,
        role: "treeitem",
        "aria-expanded": sessionsOpen,
        ...dragEvents || {}
      },
      E("span", { className: cls("bw-chevron", sessionsOpen && "bw-chevron-open") }, icon("IconTriangleRightFill14", 14)),
      E("span", { className: "bw-row-icon" }, iconChild),
      E("span", { className: cls("bw-row-label", pulse && custStyle && custStyle.textShadow && "bw-pulse-text"), title: workspace.title || workspace.leaf }, workspace.leaf),
      showBadges && pinCount > 0 ? E("span", { className: "bw-pin-ind", "aria-label": t("pinned.header"), title: t("pinned.header") }, E(PinIcon16, { size: 10 }), String(pinCount)) : null,
      // A workspace that overrides the global archive filter says so: otherwise
      // a user-set 'only' looks like the workspace simply lost its sessions.
      archivedOverride ? E("span", { className: "bw-filter-mark", title: t("wsFilter.badge"), "aria-label": t("wsFilter.badge") }, t("wsFilter.badge")) : null,
      E(StatePill, { counts, t }),
      count > 0 ? E("span", { className: "bw-row-count" }, String(count)) : null,
      E(
        "span",
        { className: "bw-row-actions", onClick: (e) => e.stopPropagation() },
        typeof onTogglePin === "function" ? E("button", {
          type: "button",
          className: "bw-icon-btn",
          "aria-pressed": pinned ? "true" : "false",
          "aria-label": pinned ? t("menu.unpinWorkspace") : t("menu.pinWorkspace"),
          title: pinned ? t("menu.unpinWorkspace") : t("menu.pinWorkspace"),
          onClick: (e) => {
            e.stopPropagation();
            onTogglePin();
          }
        }, E(PinIcon16, null)) : null,
        E("button", { type: "button", className: "bw-icon-btn", "aria-label": t("session.new"), onClick: (e) => {
          e.stopPropagation();
          onStart();
        } }, icon("IconPlusOutline16"))
      )
    );
  }
  var sessionStateOf = (row, current) => {
    if (!row) return null;
    if (row.pending === "approval" || row.pending === "plan-review" || row.pending === "question") return "warning";
    if (row.running || row.subagents > 0) return "ongoing";
    if (row.failed) return "failed";
    if (row.completed && current !== true) return "done";
    return null;
  };
  var PULSE_RANK = { warning: 4, ongoing: 3, failed: 2, done: 1 };
  var PULSE_COLORS = {
    warning: "#d29922",
    ongoing: "#ff9f45",
    failed: "#f85149",
    done: "#3fb950"
  };
  var IDLE_DOT = "#8a8a8a";
  var pulseRank = (state2) => state2 ? PULSE_RANK[state2] || 0 : 0;
  function PulseGlow({ state: state2, children }) {
    return E("span", {
      className: "bw-pulse",
      style: { "--bw-pulse-color": PULSE_COLORS[state2] || PULSE_COLORS.ongoing }
    }, children);
  }
  var STATUS_DOT_SIZE = 6;
  function StatusDot({ state: state2, size = STATUS_DOT_SIZE, label, native }) {
    if (native === true && ui && typeof ui.StateDot === "function") {
      return E(ui.StateDot, { state: state2, size: 10 });
    }
    return E("span", {
      className: "bw-state-dot",
      role: label ? "img" : void 0,
      "aria-label": label,
      style: { width: size, height: size, background: PULSE_COLORS[state2] }
    });
  }
  var relayStateOf = (row, current) => {
    const s = sessionStateOf(row, current);
    return s === "ongoing" ? null : s;
  };
  var emptyCounts = () => ({ warning: 0, ongoing: 0, failed: 0, done: 0 });
  var tallyState = (counts, state2) => {
    if (state2) counts[state2] += 1;
    return counts;
  };
  var mergeCounts = (into, from) => {
    if (!from) return into;
    for (const state2 of STATE_ORDER) into[state2] += from[state2];
    return into;
  };
  var countsTotal = (counts) => counts ? STATE_ORDER.reduce((sum, state2) => sum + counts[state2], 0) : 0;
  var countsText = (counts, t) => {
    if (!counts) return "";
    const parts = [];
    for (const state2 of STATE_ORDER) {
      if (counts[state2] > 0) parts.push(String(counts[state2]) + " " + t("state.short." + state2));
    }
    return parts.join(" \xB7 ");
  };
  function StatePill({ counts, t }) {
    const text = countsText(counts, t);
    if (text === "") return null;
    const segments = [];
    for (const state2 of STATE_ORDER) {
      if (!counts || counts[state2] < 1) continue;
      segments.push(E(
        "span",
        { key: state2, className: "bw-count-seg", style: { color: PULSE_COLORS[state2] } },
        String(counts[state2]) + " " + t("state.short." + state2)
      ));
    }
    return E("span", { className: "bw-count-pill", title: text, "aria-label": text }, ...segments);
  }
  function SessionHoverCard({ title, path, ago, absolute, branch, statusLabel, dotColor, tag, archived, t }) {
    return E(
      "div",
      { className: "bw-tip-content" },
      E("div", { className: "bw-tip-title" }, E("span", { className: "bw-tip-title-text" }, title)),
      path !== "" ? E("div", { className: "bw-tip-path" }, path) : null,
      ago !== "" || absolute !== "" ? E(
        "div",
        { className: "bw-tip-time" },
        ago !== "" ? E("span", null, ago) : null,
        ago !== "" && absolute !== "" ? E("span", { className: "bw-tip-time-sep" }, " \xB7 ") : null,
        absolute !== "" ? E("span", { className: "bw-tip-abs" }, absolute) : null
      ) : null,
      branch !== "" ? E("div", { className: "bw-tip-branch" }, icon("IconBranchOutline16", 12), E("span", { className: "bw-tip-branch-name" }, branch)) : null,
      E(
        "div",
        { className: "bw-tip-status" },
        E("span", { className: "bw-tip-dot", style: { background: dotColor } }),
        E("span", null, statusLabel),
        // The shipped card stops at the status line; the project tag rides the
        // same row (right-aligned) instead of squeezing the title.
        tag ? E("span", { className: "bw-tip-tag" }, tag) : null
      ),
      archived ? E("div", { className: "bw-tip-status bw-tip-archived" }, icon("IconArchiveOutline20", 12), E("span", null, t("session.archived"))) : null
    );
  }
  function SessionRow({ node, depth, current, onOpen, onContextMenu, onMenu, now, dropHalf, dragEvents, custStyle, breathing, statusDots, pinned, onTogglePin, onLegacyUnarchive, workspaceTag, tagOnHover, tooltip, renderSlot, rowKey, badges, t }) {
    const showBadges = badges !== false;
    const state2 = sessionStateOf(node, current);
    const status = state2 === null ? null : {
      state: state2,
      title: state2 === "warning" ? t("status." + (node.pending === "plan-review" ? "planReview" : node.pending)) : state2 === "ongoing" ? node.running ? t("status.running") : t("status.subagents", { n: node.subagents }) : state2 === "failed" ? t("status.failed") : t("status.completed")
    };
    const hasHoverLabel = tooltip === true && node.blank !== true;
    const cwd = hasHoverLabel && typeof node.cwd === "string" ? node.cwd.trim() : "";
    const branch = useGitBranch(cwd);
    const hoverCard = hasHoverLabel ? () => E(SessionHoverCard, {
      title: node.leaf || node.title,
      path: abbreviateHome(cwd),
      ago: Number(node.updatedAt) > 0 ? agoLabel(Number(node.updatedAt), now, t, ui.relativeTime) : "",
      absolute: Number(node.updatedAt) > 0 ? new Date(Number(node.updatedAt)).toLocaleString() : "",
      branch,
      statusLabel: status === null ? t("status.idle") : status.title,
      dotColor: status === null ? IDLE_DOT : PULSE_COLORS[status.state] || PULSE_COLORS.ongoing,
      tag: workspaceTag || null,
      archived: node.archived === true,
      t
    }) : null;
    const tip = useHoverTip({
      content: hoverCard,
      delayMs: 300,
      gap: 8,
      maxWidth: 244,
      // The resolver renders a cached value, so the refresh rides the opening of
      // the bubble instead of the render (the cache batches a whole hover burst).
      onShow: cwd === "" ? void 0 : () => branchCache.ensure([cwd])
    });
    const slot = typeof renderSlot === "function" ? renderSlot : null;
    const blank = node.blank === true;
    const hasSeats = slot !== null && !blank;
    const leadingSlot = hasSeats && state2 === null && !node.archived ? slot("sidebar.session.row.leading", { sessionId: node.id }) : null;
    const trailingSlot = hasSeats ? slot("sidebar.session.row.trailing", { sessionId: node.id }) : null;
    const actionSlot = hasSeats ? slot("sidebar.workspaces.session.row.action", { sessionId: node.id, displayTitle: String(node.leaf || node.title || "") }) : null;
    const renderActions = () => {
      if (hasSeats) {
        return actionSlot === null ? null : E(
          "span",
          { className: "bw-row-actions", onClick: (e) => e.stopPropagation() },
          E("span", { className: "bw-row-slot" }, actionSlot)
        );
      }
      const menuButton = blank === true || typeof onMenu !== "function" ? null : E("button", {
        type: "button",
        className: "bw-icon-btn bw-menu-btn",
        "aria-label": t("menu.more"),
        title: t("menu.more"),
        "aria-haspopup": "menu",
        onClick: (e) => {
          e.stopPropagation();
          const rect = e.currentTarget && typeof e.currentTarget.getBoundingClientRect === "function" ? e.currentTarget.getBoundingClientRect() : { left: 0, bottom: 0 };
          onMenu({ clientX: rect.left, clientY: rect.bottom + 2, preventDefault: () => {
          } });
        }
      }, icon("IconEllipsisOutline16", 14));
      let button = null;
      if (node.archived) {
        button = E("button", {
          type: "button",
          className: "bw-icon-btn",
          disabled: typeof onLegacyUnarchive !== "function",
          "aria-label": t("menu.unarchive"),
          title: t("menu.unarchive"),
          onClick: (e) => {
            e.stopPropagation();
            if (onLegacyUnarchive) onLegacyUnarchive(node.id);
          }
        }, icon("IconArchiveOutline20", 14));
      } else if (blank !== true && typeof onTogglePin === "function") {
        button = E("button", {
          type: "button",
          className: "bw-icon-btn",
          "aria-pressed": pinned ? "true" : "false",
          "aria-label": pinned ? t("menu.unpin") : t("menu.pin"),
          title: pinned ? t("menu.unpin") : t("menu.pin"),
          onClick: (e) => {
            e.stopPropagation();
            if (onTogglePin) onTogglePin(node.id);
          }
        }, E(PinIcon16, null));
      }
      if (button === null && menuButton === null) return null;
      return E("span", { className: "bw-row-actions", onClick: (e) => e.stopPropagation() }, button, menuButton);
    };
    const row = E(
      "div",
      {
        className: cls("bw-row", "bw-session-row", node.archived && "bw-session-row-archived", current && "bw-row-current", pinned && "bw-session-row-pinned", workspaceTag && !tagOnHover && "bw-tray-row", dropHalf === "before" && "bw-drop-before", dropHalf === "after" && "bw-drop-after"),
        "data-bw-context": "session",
        "data-bw-session-id": node.id,
        // Read by the shipped AnimatedRows (FLIP) — a row without the attribute is
        // simply not animated.
        "data-row-key": rowKey,
        ...hasHoverLabel ? tip.attach : null,
        style: { paddingLeft: 8 + depth * 12, ...custStyle || {} },
        // The event carries Shift, which the browser turns into "open a new tab".
        onClick: (event) => onOpen(node.id, event),
        onContextMenu,
        role: "treeitem",
        "aria-current": current || void 0,
        ...dragEvents || {}
      },
      showBadges && pinned ? E("span", { className: "bw-pin-mark" }, E(PinIcon16, null)) : null,
      leadingSlot !== null ? E("span", { className: "bw-row-icon" }, leadingSlot) : E(
        "span",
        { className: "bw-row-icon", title: status ? status.title : void 0 },
        status ? state2 === "ongoing" ? breathing ? E(PulseGlow, { state: "ongoing" }, E(StatusDot, { state: "ongoing", label: status.title, native: statusDots === false })) : E(StatusDot, { state: "ongoing", label: status.title, native: statusDots === false }) : E(StatusDot, { state: status.state, label: status.title, native: statusDots === false }) : E("span", { className: "bw-dot" })
      ),
      E("span", { className: "bw-row-label" }, node.leaf || node.title),
      showBadges && node.archived ? E("span", { className: "bw-archive-mark", role: "img", "aria-label": t("session.archived"), title: t("session.archived") }, icon("IconArchiveOutline20", 14)) : null,
      workspaceTag ? renderWsTag(workspaceTag, tagOnHover) : null,
      // With no leading seat to carry it, the plugin draws the schedule mark the
      // shipped schedule plugin would have rendered there.
      showBadges && !hasSeats && node.hasActiveSchedule ? E("span", { className: "bw-schedule-badge", role: "img", "aria-label": t("schedule.active"), title: t("schedule.active") }, icon("IconAlarmClockOutline16", 14)) : null,
      E("span", { className: "bw-row-time" }, timeLabel(node.updatedAt, now, t, ui.relativeTime)),
      trailingSlot !== null ? E("span", { className: "bw-row-trailing" }, trailingSlot) : null,
      renderActions(),
      // Out of flow (position:fixed), so it adds no flex item to the row.
      hasHoverLabel ? tip.bubble : null
    );
    return row;
  }
  function MoreRows({ remaining, onMore, t }) {
    const nodeRef = React.useRef(null);
    const moreRef = React.useRef(onMore);
    const remainingRef = React.useRef(remaining);
    moreRef.current = onMore;
    remainingRef.current = remaining;
    React.useEffect(() => {
      if (typeof IntersectionObserver !== "function" || nodeRef.current === null) return void 0;
      let armed = false;
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            armed = false;
            continue;
          }
          if (armed || remainingRef.current <= 0) continue;
          armed = true;
          moreRef.current();
        }
      }, { rootMargin: "0px 0px 120px 0px" });
      observer.observe(nodeRef.current);
      return () => {
        observer.disconnect();
      };
    }, []);
    if (remaining <= 0) return null;
    return E(
      "div",
      {
        ref: nodeRef,
        className: "bw-more",
        role: "button",
        tabIndex: 0,
        title: t("sessions.more"),
        onClick: () => onMore(),
        onKeyDown: (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onMore();
          }
        }
      },
      E("span", { className: "bw-more-label" }, t("sessions.more")),
      E("span", { className: "bw-more-count" }, String(remaining))
    );
  }
  function SessionGroupRow({ name, depth, expanded, count, onToggle, onContextMenu, dropInto, dragEvents, custStyle, pulse, counts, statusDots, t }) {
    return E(
      "div",
      {
        "data-bw-context": "session-group",
        className: cls("bw-row", "bw-sgroup-row", dropInto && "bw-drop-into"),
        style: { paddingLeft: 10 + depth * 12, ...custStyle || {} },
        onClick: onToggle,
        onContextMenu,
        role: "treeitem",
        "aria-expanded": expanded,
        ...dragEvents || {}
      },
      E("span", { className: cls("bw-chevron", expanded && "bw-chevron-open") }, icon("IconTriangleRightFill14", 14)),
      // Session groups have no icon slot: a collapsed group with hidden
      // status relays through the same breathing dot as the rows inside it.
      pulse ? E(PulseGlow, { state: pulse }, E(StatusDot, { state: pulse, native: statusDots === false })) : null,
      E("span", { className: "bw-row-label" }, name),
      E(StatePill, { counts, t }),
      count > 0 ? E("span", { className: "bw-row-count" }, String(count)) : null
    );
  }

  // src/client/browser/model.ts
  function createBrowserModel(input) {
    const {
      items,
      list,
      archivedSet,
      archivedFilter,
      subCounts,
      pending,
      statuses,
      t,
      sessionSectionOf,
      drag,
      sortOrder,
      viewMode,
      storeFolders,
      compactChains,
      workspaceGroupOf,
      statusPulse,
      expandedMap,
      sessionsExpandedMap,
      sessionGroupsMap,
      userTitleIds,
      titleMemory,
      stateFilter,
      pendingArchived
    } = input;
    const filterOf = (workspaceId) => typeof input.resolveArchived === "function" ? input.resolveArchived(workspaceId) : archivedFilter;
    const pinnedWorkspaceSet = new Set(
      (Array.isArray(input.pinnedWorkspaces) ? input.pinnedWorkspaces : []).map((id) => String(id))
    );
    const currentSessionId = currentSessionIdOf(list);
    const accounted = /* @__PURE__ */ new Set();
    const workspaceIndexOf = /* @__PURE__ */ new Map();
    for (const workspace of items || []) for (const id of workspace.sessionIds || []) {
      accounted.add(id);
      workspaceIndexOf.set(id, workspace.workspaceId);
    }
    const statusOf = (id) => statuses && typeof statuses.get === "function" ? statuses.get(id) : void 0;
    const buildRow = (id, summary) => {
      const status = statusOf(id);
      const workspace = (items || []).find((item) => item.workspaceId === workspaceIndexOf.get(id));
      const listed = sessionTitleOf(summary, t);
      const remembered = titleMemory && typeof titleMemory[id] === "string" ? titleMemory[id] : "";
      const title = listed !== "" || summary.blank || remembered === "" ? listed : remembered;
      return {
        id,
        cwd: summary.cwd || workspace && workspace.path || "",
        title,
        leaf: title,
        blank: !!summary.blank,
        archived: archivedSet.has(id),
        // The status store wins when present; the list snapshot only carries the
        // older fields (and no live running flag at all).
        running: status && status.running !== void 0 ? status.running === true : !!summary.running,
        completed: status ? status.completionUnread === true : summary.completed === true,
        // The host exposes no failure flag on the status store; the list summary's
        // own continuation projection is the one durable "this turn failed" fact.
        failed: failedTurnOf(summary),
        hasActiveSchedule: hasActiveScheduleOf(summary),
        subagents: subCounts.get(id) || 0,
        updatedAt: summary.updatedAt || 0,
        pending: pendingKindOf(pending, id) || statusPendingKindOf(status)
      };
    };
    const rowOf = (id) => {
      const summary = list && list.byId ? list.byId[id] : void 0;
      if (!summary || !sessionVisible(summary, currentSessionId, archivedSet, filterOf(workspaceIndexOf.get(id)))) return null;
      return buildRow(id, summary);
    };
    const pendingRowOf = (id) => {
      const summary = list && list.byId ? list.byId[id] : void 0;
      if (!summary || summary.origin === "subagent" || summary.blank) return null;
      const row = buildRow(id, summary);
      if (row.archived && !pendingArchived) return null;
      return row;
    };
    const stateOfRow = (row) => row ? sessionStateOf(row, currentSessionId !== null && currentSessionId === String(row.id)) : null;
    const stateCounts = emptyCounts();
    if (list && Array.isArray(list.ids)) {
      for (const id of list.ids) {
        const row = rowOf(id);
        if (row) tallyState(stateCounts, stateOfRow(row));
      }
    }
    const sessionRowOf = (id) => {
      const row = rowOf(id);
      if (row === null) return null;
      if (stateFilter && stateOfRow(row) !== stateFilter) return null;
      return row;
    };
    const ungrouped = [];
    if (list && Array.isArray(list.ids)) {
      for (const id of list.ids) {
        if (accounted.has(id)) continue;
        const row = sessionRowOf(id);
        if (row) ungrouped.push(row);
      }
      ungrouped.sort((a, b) => b.updatedAt - a.updatedAt);
    }
    const sectionedSessions = (list && list.ids || []).filter((id) => sessionSectionOf(id) !== null).map(sessionRowOf).filter(Boolean);
    const draggingWorkspace = drag !== null && drag.kind === "workspace";
    const workspaceRecency = /* @__PURE__ */ new Map();
    const workspaceRowsOf = (workspace) => {
      const rows = (workspace.sessionIds || []).filter((id) => sessionSectionOf(id) === null).map(sessionRowOf).filter(Boolean);
      workspaceRecency.set(workspace.workspaceId, rows.reduce((latest, row) => Math.max(latest, row.updatedAt), 0));
      return rows;
    };
    const pinnedWorkspaceRows = (() => {
      const ids = Array.from(pinnedWorkspaceSet);
      if (ids.length === 0) return [];
      const byId = new Map((items || []).map((workspace) => [String(workspace.workspaceId), workspace]));
      const chosen = ids.map((id) => byId.get(id)).filter(Boolean);
      return buildWorkspaceList(chosen, void 0).workspaces;
    })();
    const visibleItems = (items || []).filter((workspace) => {
      if (pinnedWorkspaceSet.has(String(workspace.workspaceId))) return false;
      const rows = workspaceRowsOf(workspace);
      const filter = filterOf(workspace.workspaceId);
      if (stateFilter && rows.length === 0) return false;
      if (filter !== "only" || rows.length > 0) return true;
      return typeof input.hasArchivedOverride === "function" && input.hasArchivedOverride(workspace.workspaceId);
    });
    const recency = sortOrder === "latest" ? workspaceRecency : void 0;
    const projectItems = visibleItems.filter((workspace) => !workspaceGroupOf(workspace.workspaceId));
    const tree = (() => {
      if (viewMode === "workspaces") return buildWorkspaceList(projectItems, recency);
      const built = buildTree(projectItems, archivedFilter === "only" ? [] : storeFolders, recency);
      if (!compactChains || draggingWorkspace) return built;
      return { ...built, folders: built.folders.map((f) => materializeChain(compressTree(f))), workspaces: built.workspaces };
    })();
    const sessionsOf = (workspace, includeSectioned = false) => {
      const rows = [];
      for (const id of workspace.sessionIds || []) {
        if (!includeSectioned && sessionSectionOf(id) !== null) continue;
        const row = sessionRowOf(id);
        if (row) rows.push(row);
      }
      return orderRows(rows, sortOrder);
    };
    const isUserTitle = (row) => userTitleIds === void 0 || userTitleIds.has(String(row.id));
    const viewedSessionId = currentSessionId;
    const nodePulseOf = (sessionNode) => {
      let best = null;
      for (const group of sessionNode.groups || []) {
        const s = nodePulseOf(group);
        if (pulseRank(s) > pulseRank(best)) best = s;
      }
      for (const row of sessionNode.sessions || []) {
        const s = relayStateOf(row, viewedSessionId !== null && String(row.id) === viewedSessionId);
        if (pulseRank(s) > pulseRank(best)) best = s;
      }
      return best;
    };
    const wsPulseOf = (workspace) => !statusPulse || sessionsOpenOf(workspace.workspaceId) ? null : nodePulseOf(buildSessionTree(sessionsOf(workspace)));
    const wsAllPulseOf = (workspace) => !statusPulse ? null : nodePulseOf(buildSessionTree(sessionsOf(workspace)));
    const folderPulseOf = (node) => {
      if (node.kind === "ws") return wsAllPulseOf(node.workspace);
      let best = null;
      for (const child of node.folders) {
        const s = folderPulseOf(child);
        if (pulseRank(s) > pulseRank(best)) best = s;
      }
      for (const w of node.workspaces) {
        const s = wsAllPulseOf(w);
        if (pulseRank(s) > pulseRank(best)) best = s;
      }
      return best;
    };
    const rowsCounts = (rows) => {
      const counts = emptyCounts();
      for (const row of rows) tallyState(counts, stateOfRow(row));
      return counts;
    };
    const nodeCountsOf = (sessionNode) => {
      const counts = emptyCounts();
      for (const group of sessionNode.groups || []) mergeCounts(counts, nodeCountsOf(group));
      for (const row of sessionNode.sessions || []) tallyState(counts, stateOfRow(row));
      return counts;
    };
    const wsAllCountsOf = (workspace) => nodeCountsOf(buildSessionTree(sessionsOf(workspace)));
    const wsCountsOf = (workspace) => sessionsOpenOf(workspace.workspaceId) ? null : wsAllCountsOf(workspace);
    const folderCountsOf = (node) => {
      if (node.kind === "ws") return wsAllCountsOf(node.workspace);
      const counts = emptyCounts();
      for (const child of node.folders) mergeCounts(counts, folderCountsOf(child));
      for (const workspace of node.workspaces) mergeCounts(counts, wsAllCountsOf(workspace));
      return counts;
    };
    const folderCountsShown = (node) => folderExpanded(node.path) ? null : folderCountsOf(node);
    const nodeCountsShown = (key, node) => sessionGroupOpen(key) ? null : nodeCountsOf(node);
    const pendingRows = [];
    if (list && Array.isArray(list.ids)) {
      for (const id of list.ids) {
        const row = pendingRowOf(id);
        if (!row) continue;
        const state2 = stateOfRow(row);
        if (state2 !== "warning" && state2 !== "failed") continue;
        if (stateFilter && state2 !== stateFilter) continue;
        pendingRows.push(row);
      }
      pendingRows.sort((a, b) => {
        const rank = (row) => stateOfRow(row) === "warning" ? 0 : 1;
        return rank(a) - rank(b) || b.updatedAt - a.updatedAt;
      });
    }
    const folderExpanded = (path) => expandedMap ? expandedMap[path] !== false : true;
    const sessionsOpenOf = (workspaceId) => sessionsExpandedMap ? sessionsExpandedMap[workspaceId] !== false : true;
    const sessionGroupOpen = (key) => sessionGroupsMap ? sessionGroupsMap[key] !== false : true;
    return {
      accounted,
      workspaceIndexOf,
      sessionRowOf,
      stateOfRow,
      stateCounts,
      pendingRows,
      rowsCounts,
      isUserTitle,
      ungrouped,
      sectionedSessions,
      visibleItems,
      pinnedWorkspaceRows,
      workspaceRecency,
      recency,
      projectItems,
      tree,
      sessionsOf,
      nodePulseOf,
      wsPulseOf,
      wsAllPulseOf,
      nodeCountsOf,
      wsAllCountsOf,
      wsCountsOf,
      folderPulseOf,
      folderCountsOf,
      folderCountsShown,
      nodeCountsShown,
      folderExpanded,
      sessionsOpenOf,
      sessionGroupOpen
    };
  }

  // src/client/browser/dnd.ts
  function createDnd(input) {
    const {
      archivedSet,
      assignSessionSection,
      assignWorkspaceGroup,
      automaticSort,
      drag,
      fail,
      findTreeNode,
      groupedView,
      insertSessionBefore,
      insertWorkspaceBefore,
      items,
      pinnedSet,
      recency,
      renameByUser,
      renameWorkspace,
      sessionsOf,
      setDrag,
      tree,
      viewMode,
      visibleItems,
      workspaceGroupOf,
      workspaceGroups,
      wsDragArmTimer
    } = input;
    React.useEffect(() => {
      if (drag === null) return;
      const accept = (event) => {
        event.preventDefault();
        if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
      };
      const acceptDrop = (event) => {
        event.preventDefault();
      };
      document.addEventListener("dragover", accept);
      document.addEventListener("drop", acceptDrop);
      return () => {
        document.removeEventListener("dragover", accept);
        document.removeEventListener("drop", acceptDrop);
      };
    }, [drag === null]);
    const rowHalf = (event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      return event.clientY < rect.top + rect.height / 2 ? "before" : "after";
    };
    const dragMatches = (kind) => drag !== null && drag.kind === kind;
    const canReorderWorkspaces = !automaticSort && groupedView && typeof insertWorkspaceBefore === "function";
    const canMoveWorkspaceGroup = groupedView && workspaceGroups.length > 0;
    const canDragWorkspace = canReorderWorkspaces || canMoveWorkspaceGroup;
    const canReorderSessions = typeof insertSessionBefore === "function";
    const wsDropHalf = (workspaceId) => {
      if (!dragMatches("workspace") || !canReorderWorkspaces) return null;
      const over = drag.over;
      return over && over.kind === "workspace" && over.target === workspaceId ? over.half : null;
    };
    const wsDropInto = (path) => dragMatches("workspace") && drag.over && drag.over.kind === "folder" && drag.over.target === path;
    const workspaceDragEvents = (workspace) => ({
      draggable: canDragWorkspace,
      onDragStart: (event) => {
        if (!canDragWorkspace) return;
        event.stopPropagation();
        try {
          event.dataTransfer.effectAllowed = "move";
          event.dataTransfer.setData("text/plain", workspace.workspaceId);
        } catch {
        }
        const segs = splitTitleSegs(workspace.title);
        const sourceLeaf = segs.length > 0 ? segs[segs.length - 1] : workspace.leaf || String(workspace.workspaceId);
        const sourceFolder = segs.length > 1 ? segs.slice(0, -1).join("/") : "";
        if (wsDragArmTimer.current !== null) clearTimeout(wsDragArmTimer.current);
        wsDragArmTimer.current = setTimeout(() => {
          wsDragArmTimer.current = null;
          setDrag({ kind: "workspace", source: { workspaceId: workspace.workspaceId, leaf: sourceLeaf, folderPath: sourceFolder }, over: null });
        }, 0);
      },
      onDragEnd: () => {
        if (wsDragArmTimer.current !== null) {
          clearTimeout(wsDragArmTimer.current);
          wsDragArmTimer.current = null;
        }
        setDrag(null);
      },
      onDragOver: (event) => {
        if (!dragMatches("workspace") || !canDragWorkspace) return;
        if (!canReorderWorkspaces && workspaceGroupOf(drag.source.workspaceId) === workspaceGroupOf(workspace.workspaceId)) return;
        event.preventDefault();
        event.stopPropagation();
        try {
          event.dataTransfer.dropEffect = "move";
        } catch {
        }
        const half = rowHalf(event);
        setDrag((current) => current && current.over && current.over.kind === "workspace" && current.over.target === workspace.workspaceId && current.over.half === half ? current : current ? { ...current, over: { kind: "workspace", target: workspace.workspaceId, half } } : current);
      },
      onDrop: (event) => {
        if (!dragMatches("workspace") || !canDragWorkspace) return;
        if (!canReorderWorkspaces && workspaceGroupOf(drag.source.workspaceId) === workspaceGroupOf(workspace.workspaceId)) return;
        event.preventDefault();
        event.stopPropagation();
        const half = drag.over && drag.over.kind === "workspace" && drag.over.target === workspace.workspaceId ? drag.over.half : rowHalf(event);
        commitWorkspaceDrop(workspace, half);
      }
    });
    const folderDropEvents = (path) => ({
      onDragOver: (event) => {
        if (!dragMatches("workspace") || !canReorderWorkspaces || workspaceGroupOf(drag.source.workspaceId)) return;
        event.preventDefault();
        event.stopPropagation();
        try {
          event.dataTransfer.dropEffect = "move";
        } catch {
        }
        setDrag((current) => current && current.over && current.over.kind === "folder" && current.over.target === path ? current : current ? { ...current, over: { kind: "folder", target: path } } : current);
      },
      onDrop: (event) => {
        if (!dragMatches("workspace") || !canReorderWorkspaces || workspaceGroupOf(drag.source.workspaceId)) return;
        event.preventDefault();
        event.stopPropagation();
        commitWorkspaceMoveInto(path);
      }
    });
    const nextWorkspaceAfter = (folderPath, workspaceId) => {
      const groupId = workspaceGroupOf(workspaceId);
      if (groupId) {
        const rows = buildWorkspaceList(visibleItems.filter((workspace) => workspaceGroupOf(workspace.workspaceId) === groupId), recency).workspaces;
        const index2 = rows.findIndex((workspace) => workspace.workspaceId === workspaceId);
        return rows[index2 + 1] && rows[index2 + 1].workspaceId;
      }
      if (viewMode === "workspaces") {
        const index2 = tree.workspaces.findIndex((workspace) => workspace.workspaceId === workspaceId);
        return tree.workspaces[index2 + 1] && tree.workspaces[index2 + 1].workspaceId;
      }
      const node = findTreeNode(tree, folderPath);
      if (!node) return void 0;
      const index = node.workspaces.findIndex((w) => w.workspaceId === workspaceId);
      return index === -1 ? void 0 : node.workspaces[index + 1] ? node.workspaces[index + 1].workspaceId : void 0;
    };
    const commitWorkspaceDrop = (targetWorkspace, half) => {
      if (!drag || !canDragWorkspace) {
        setDrag(null);
        return;
      }
      const source = drag.source;
      setDrag(null);
      if (source.workspaceId === targetWorkspace.workspaceId) return;
      const sourceGroup = workspaceGroupOf(source.workspaceId);
      const targetGroup = workspaceGroupOf(targetWorkspace.workspaceId);
      const anchor = half === "after" ? nextWorkspaceAfter(targetWorkspace.folderPath || "", targetWorkspace.workspaceId) : targetWorkspace.workspaceId;
      if (sourceGroup !== targetGroup) assignWorkspaceGroup(source.workspaceId, targetGroup);
      if (!canReorderWorkspaces) return;
      const sameFolder = sourceGroup !== targetGroup || !!targetGroup || viewMode === "workspaces" || (targetWorkspace.folderPath || "") === source.folderPath;
      const chain = sameFolder ? Promise.resolve() : Promise.resolve().then(() => {
        const newTitle = (targetWorkspace.folderPath || "") !== "" ? (targetWorkspace.folderPath || "") + "/" + source.leaf : source.leaf;
        return renameWorkspace(source.workspaceId, newTitle);
      });
      chain.then(() => anchor !== void 0 ? insertWorkspaceBefore(source.workspaceId, anchor) : insertWorkspaceBefore(source.workspaceId)).catch(fail);
    };
    const commitWorkspaceMoveInto = (folderPath) => {
      if (!drag || !canReorderWorkspaces || viewMode !== "projects" || workspaceGroupOf(drag.source.workspaceId)) {
        setDrag(null);
        return;
      }
      const source = drag.source;
      setDrag(null);
      if (source.folderPath === folderPath) return;
      const newTitle = folderPath !== "" ? folderPath + "/" + source.leaf : source.leaf;
      Promise.resolve().then(() => renameWorkspace(source.workspaceId, newTitle)).then(() => insertWorkspaceBefore(source.workspaceId)).catch(fail);
    };
    const workspaceGroupDropEvents = (groupId) => ({
      onDragOver: (event) => {
        if (!dragMatches("workspace") && !dragMatches("session") || !canMoveWorkspaceGroup) return;
        event.preventDefault();
        event.stopPropagation();
        try {
          event.dataTransfer.dropEffect = "move";
        } catch {
        }
        setDrag((current) => {
          if (!current || current.over && current.over.kind === "wgroup" && current.over.target === groupId) return current;
          return { ...current, over: { kind: "wgroup", target: groupId } };
        });
      },
      onDrop: (event) => {
        if (!dragMatches("workspace") && !dragMatches("session") || !canMoveWorkspaceGroup) return;
        event.preventDefault();
        event.stopPropagation();
        if (drag.kind === "session") assignSessionSection(drag.source.sessionId, groupId);
        else assignWorkspaceGroup(drag.source.workspaceId, groupId);
        setDrag(null);
      }
    });
    const sessDropHalf = (sessionId) => {
      if (!dragMatches("session") || drag.source.sectioned || automaticSort || !groupedView) return null;
      const over = drag.over;
      return over && over.kind === "session" && over.target === sessionId ? over.half : null;
    };
    const sgroupDropInto = (workspaceId, path) => !automaticSort && dragMatches("session") && !drag.source.sectioned && drag.source.workspaceId === workspaceId && drag.over && drag.over.kind === "sgroup" && drag.over.target === path;
    const sessionDraggable = (session) => {
      if (!groupedView || session.blank) return false;
      if (workspaceGroups.length > 0) return true;
      return !automaticSort && !session.archived && !pinnedSet.has(session.id);
    };
    const sessionDragEvents = (session, workspaceId, sectioned = false) => ({
      draggable: sessionDraggable(session),
      onDragStart: (event) => {
        if (!sessionDraggable(session)) return;
        event.stopPropagation();
        try {
          event.dataTransfer.effectAllowed = "move";
          event.dataTransfer.setData("text/plain", session.id);
        } catch {
        }
        setDrag({ kind: "session", source: { sessionId: session.id, workspaceId, sectioned, title: session.title, leaf: session.leaf || session.title }, over: null });
      },
      onDragEnd: () => setDrag(null),
      onDragOver: (event) => {
        if (!dragMatches("session") || drag.source.sectioned || sectioned || !canReorderSessions || automaticSort || !groupedView || drag.source.workspaceId !== workspaceId || session.archived || archivedSet.has(drag.source.sessionId) || pinnedSet.has(session.id) || pinnedSet.has(drag.source.sessionId)) return;
        event.preventDefault();
        event.stopPropagation();
        try {
          event.dataTransfer.dropEffect = "move";
        } catch {
        }
        const half = rowHalf(event);
        setDrag((current) => current && current.over && current.over.kind === "session" && current.over.target === session.id && current.over.half === half ? current : current ? { ...current, over: { kind: "session", target: session.id, half } } : current);
      },
      onDrop: (event) => {
        if (!dragMatches("session") || drag.source.sectioned || sectioned || !canReorderSessions || automaticSort || !groupedView || drag.source.workspaceId !== workspaceId || session.archived || archivedSet.has(drag.source.sessionId) || pinnedSet.has(session.id) || pinnedSet.has(drag.source.sessionId)) return;
        event.preventDefault();
        event.stopPropagation();
        const half = drag.over && drag.over.kind === "session" && drag.over.target === session.id ? drag.over.half : rowHalf(event);
        commitSessionDrop(workspaceId, session.id, half);
      }
    });
    const sgroupDropEvents = (workspaceId, path) => ({
      onDragOver: (event) => {
        if (!dragMatches("session") || drag.source.sectioned || automaticSort || !groupedView || archivedSet.has(drag.source.sessionId) || drag.source.workspaceId !== workspaceId) return;
        event.preventDefault();
        event.stopPropagation();
        try {
          event.dataTransfer.dropEffect = "move";
        } catch {
        }
        setDrag((current) => current && current.over && current.over.kind === "sgroup" && current.over.target === path ? current : current ? { ...current, over: { kind: "sgroup", target: path } } : current);
      },
      onDrop: (event) => {
        if (!dragMatches("session") || drag.source.sectioned || automaticSort || !groupedView || archivedSet.has(drag.source.sessionId) || drag.source.workspaceId !== workspaceId) return;
        event.preventDefault();
        event.stopPropagation();
        commitSessionMoveInto(workspaceId, path);
      }
    });
    const commitSessionDrop = (workspaceId, targetSessionId, half) => {
      if (!drag) return;
      const source = drag.source;
      setDrag(null);
      if (!canReorderSessions || automaticSort || !groupedView) return;
      if (archivedSet.has(source.sessionId) || archivedSet.has(targetSessionId)) return;
      if (pinnedSet.has(source.sessionId) || pinnedSet.has(targetSessionId)) return;
      if (source.sessionId === targetSessionId) return;
      const workspace = (items || []).find((w) => w.workspaceId === workspaceId);
      if (!workspace) return;
      const flat = sessionsOf(workspace);
      const index = flat.findIndex((s) => s.id === targetSessionId);
      const anchor = half === "after" ? index === -1 ? void 0 : flat[index + 1] ? flat[index + 1].id : void 0 : targetSessionId;
      Promise.resolve().then(() => anchor !== void 0 ? insertSessionBefore(workspaceId, source.sessionId, anchor) : insertSessionBefore(workspaceId, source.sessionId)).catch(fail);
    };
    const commitSessionMoveInto = (workspaceId, groupPath) => {
      if (!drag || automaticSort || !groupedView || archivedSet.has(drag.source.sessionId)) {
        setDrag(null);
        return;
      }
      const source = drag.source;
      setDrag(null);
      const newTitle = groupPath !== "" ? groupPath + "/" + source.leaf : source.leaf;
      if (newTitle === source.title) return;
      Promise.resolve().then(() => renameByUser(source.sessionId, newTitle)).catch(fail);
    };
    return { canDragWorkspace, canMoveWorkspaceGroup, canReorderSessions, canReorderWorkspaces, commitSessionDrop, commitSessionMoveInto, commitWorkspaceDrop, commitWorkspaceMoveInto, dragMatches, folderDropEvents, nextWorkspaceAfter, rowHalf, sessDropHalf, sessionDragEvents, sessionDraggable, sgroupDropEvents, sgroupDropInto, workspaceDragEvents, workspaceGroupDropEvents, wsDropHalf, wsDropInto };
  }
  function useTabReorder({ onReorder }) {
    const [dragId, setDragId] = React.useState(null);
    const [overId, setOverId] = React.useState(null);
    const lastOverRef = React.useRef(null);
    React.useEffect(() => {
      if (dragId === null) return void 0;
      const accept = (event) => {
        event.preventDefault();
        if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
      };
      const acceptDrop = (event) => {
        event.preventDefault();
      };
      document.addEventListener("dragover", accept);
      document.addEventListener("drop", acceptDrop);
      return () => {
        document.removeEventListener("dragover", accept);
        document.removeEventListener("drop", acceptDrop);
      };
    }, [dragId === null]);
    const eventsFor = (id) => ({
      draggable: true,
      onDragStart: (event) => {
        lastOverRef.current = null;
        setDragId(id);
        try {
          event.dataTransfer.setData("text/plain", id);
          event.dataTransfer.effectAllowed = "move";
        } catch {
        }
      },
      onDragOver: (event) => {
        if (!dragId || dragId === id) return;
        event.preventDefault();
        try {
          event.dataTransfer.dropEffect = "move";
        } catch {
        }
        if (lastOverRef.current === id) return;
        lastOverRef.current = id;
        setOverId(id);
        if (typeof onReorder === "function") onReorder(dragId, id);
      },
      onDragLeave: () => {
        if (lastOverRef.current === id) lastOverRef.current = null;
        setOverId((current) => current === id ? null : current);
      },
      onDrop: (event) => {
        event.preventDefault();
        lastOverRef.current = null;
        setDragId(null);
        setOverId(null);
      },
      onDragEnd: () => {
        lastOverRef.current = null;
        setDragId(null);
        setOverId(null);
      }
    });
    return { draggingId: dragId, overId, eventsFor };
  }

  // src/client/core/appearance.ts
  var SWATCHES = ["", "#5b8def", "#3fb950", "#d29922", "#f85149", "#a371f7", "#39c5cf", "#ec6cb9", "#ff9f45", "#6e7681"];
  var autoColorFor = (key) => {
    const palette = SWATCHES.filter((swatch) => swatch !== "");
    let hash = 0;
    for (let index = 0; index < key.length; index += 1) hash = hash * 31 + key.charCodeAt(index) >>> 0;
    return palette[hash % palette.length];
  };

  // src/client/browser/actions.ts
  function createActions(input) {
    const {
      actions,
      deleteSession,
      deleteWorkspace,
      deletingRef,
      fail,
      items,
      list,
      pinnedList: pinnedList2,
      refreshSessions,
      renameByUser,
      renameWorkspace,
      sessionsOf,
      setDeleting,
      setDialog,
      setErrorText,
      setNotice,
      storeFolders,
      t,
      tree,
      workspaceGroupIds,
      workspaceGroupOf,
      workspaceGroups,
      workspaceIndexOf,
      autoColor
    } = input;
    const assignWorkspaceGroup = (workspaceId, groupId) => {
      const workspace = (items || []).find((workspace2) => workspace2.workspaceId === workspaceId);
      if (!workspace) return;
      if (groupId && !workspaceGroupIds.has(groupId)) return;
      actions.assignWorkspaceGroup(workspaceId, groupId);
      for (const sessionId of workspace.sessionIds || []) actions.assignSessionSection(sessionId, null);
      if (groupId) actions.setExpanded("workspace-group:" + groupId, true);
    };
    const assignSessionSection = (sessionId, groupId) => {
      if (!list || !list.byId || !list.byId[sessionId]) return;
      if (groupId && !workspaceGroupIds.has(groupId)) return;
      actions.assignSessionSection(sessionId, groupId);
      if (groupId) actions.setExpanded("workspace-group:" + groupId, true);
      if (groupId === null) {
        const workspaceId = workspaceIndexOf.get(sessionId);
        const workspaceGroup = workspaceGroupOf(workspaceId);
        if (workspaceGroup) actions.setExpanded("workspace-group:" + workspaceGroup, true);
        if (workspaceId) actions.setSessionsExpanded(workspaceId, true);
      }
    };
    const submitWorkspaceGroup = (target, rawName) => {
      const name = String(rawName || "").trim();
      if (!name) {
        setErrorText(t("wgroup.error.empty"));
        return;
      }
      if (workspaceGroups.some((group) => group.id !== target.groupId && group.name.toLocaleLowerCase() === name.toLocaleLowerCase())) {
        setErrorText(t("wgroup.error.exists"));
        return;
      }
      if (target.groupId) actions.renameWorkspaceGroup(target.groupId, name);
      else {
        const groupId = crypto.randomUUID();
        const workspaceId = (items || []).some((workspace) => workspace.workspaceId === target.workspaceId) ? target.workspaceId : void 0;
        actions.createWorkspaceGroup(groupId, name, workspaceId);
        if (workspaceId) {
          const workspace = (items || []).find((workspace2) => workspace2.workspaceId === workspaceId);
          for (const sessionId of workspace.sessionIds || []) actions.assignSessionSection(sessionId, null);
        }
        if (target.sessionId && list && list.byId && list.byId[target.sessionId]) actions.assignSessionSection(target.sessionId, groupId);
        actions.setExpanded("workspace-group:" + groupId, true);
      }
      setDialog(null);
    };
    const submitWorkspaceRename = (workspace, nextTitle) => {
      const title = String(nextTitle || "").trim();
      if (title === "" || title === workspace.title) {
        setDialog(null);
        return;
      }
      Promise.resolve().then(() => renameWorkspace(workspace.workspaceId, title)).then(() => setDialog(null)).catch(fail);
    };
    const submitWorkspaceDelete = (workspace) => {
      Promise.resolve().then(() => deleteWorkspace(workspace.workspaceId)).then(() => {
        if (actions && typeof actions.forgetWorkspace === "function") actions.forgetWorkspace(workspace.workspaceId);
        setDialog(null);
      }).catch(fail);
    };
    const submitSessionRename = (session, nextTitle) => {
      const title = String(nextTitle || "").trim();
      if (title === "" || title === session.title) {
        setDialog(null);
        return;
      }
      Promise.resolve().then(() => renameByUser(session.id, title)).then(() => setDialog(null)).catch(fail);
    };
    const submitSessionDelete = async (session) => {
      if (deletingRef.current || typeof deleteSession !== "function" || session.blank) return;
      deletingRef.current = true;
      setDeleting(true);
      try {
        const result = await deleteSession(session.id);
        saveTabs(forgetTab(session.id).tabs);
        actions.assignSessionSection(session.id, null);
        setDialog(null);
        setNotice(t("session.delete.done"));
        try {
          if (typeof refreshSessions === "function") await refreshSessions();
        } catch (error) {
          setErrorText(t("session.delete.cleanupWarning") + "\n" + messageOf(error));
        }
        if (result && Array.isArray(result.warnings) && result.warnings.length > 0) setErrorText(t("session.delete.cleanupWarning"));
      } catch (error) {
        fail(t("session.delete.failed", { reason: messageOf(error) }));
      } finally {
        deletingRef.current = false;
        setDeleting(false);
      }
    };
    const copySessionText = async (text, successKey) => {
      try {
        if (!await writeClipboardText(text, ui.writeClipboard)) throw new Error(t("copy.failed"));
        setNotice(t(successKey));
      } catch (error) {
        fail(messageOf(error));
      }
    };
    const submitSessionGroupRename = (target, rawName) => {
      const name = normPath(rawName);
      if (name === "") {
        setErrorText(t("folder.error.empty"));
        return;
      }
      if (name === target.name) {
        setDialog(null);
        return;
      }
      const workspace = (items || []).find((w) => w.workspaceId === target.workspaceId);
      if (!workspace) {
        setDialog(null);
        return;
      }
      const node = findSessionGroup(buildSessionTree(sessionsOf(workspace)), target.path);
      if (!node) {
        setDialog(null);
        return;
      }
      const parentPath = target.path.includes("/") ? target.path.slice(0, target.path.lastIndexOf("/")) : "";
      const nextPath = parentPath !== "" ? parentPath + "/" + name : name;
      const affected = collectSessionRows(node);
      Promise.resolve().then(async () => {
        for (const row of affected) {
          if (row.blank) continue;
          const nextTitle = nextPath + row.title.slice(target.path.length);
          await renameByUser(row.id, nextTitle);
        }
      }).then(() => setDialog(null)).catch(fail);
    };
    const findTreeNode = (node, path) => {
      if (node.path === path) return node;
      for (const folder of node.folders) {
        const hit = findTreeNode(folder, path);
        if (hit) return hit;
      }
      return null;
    };
    const submitFolderNew = (parentPath, rawPath) => {
      const parent = normPath(parentPath);
      const sub = normPath(rawPath);
      if (sub === "") {
        setErrorText(t("folder.error.empty"));
        return;
      }
      const p = parent !== "" ? parent + "/" + sub : sub;
      const derived = /* @__PURE__ */ new Set();
      for (const w of items || []) {
        const segs = splitTitleSegs(w.title);
        for (let i = 1; i < segs.length; i++) derived.add(segs.slice(0, i).join("/"));
      }
      if (storeFolders.includes(p) || derived.has(p)) {
        setErrorText(t("folder.error.exists"));
        return;
      }
      actions.addFolder(p);
      if (autoColor) {
        try {
          actions.setStyling("folder:" + p, { color: autoColorFor("folder:" + p) });
        } catch {
        }
      }
      setDialog(null);
    };
    const submitFolderRename = (oldPath, rawPath) => {
      const newPath = normPath(rawPath);
      if (newPath === "") {
        setErrorText(t("folder.error.empty"));
        return;
      }
      if (newPath === oldPath) {
        setDialog(null);
        return;
      }
      const node = findTreeNode(tree, oldPath);
      const hasChildren = node ? countWorkspaces(node) > 0 : false;
      const prefix = oldPath + "/";
      const affected = hasChildren ? (items || []).filter((w) => !workspaceGroupOf(w.workspaceId) && String(w.title || "").startsWith(prefix)) : [];
      Promise.resolve().then(async () => {
        for (const w of affected) {
          const nextTitle = newPath + String(w.title).slice(oldPath.length);
          await renameWorkspace(w.workspaceId, nextTitle);
        }
      }).then(() => {
        actions.renameFolder(oldPath, newPath);
        setDialog(null);
      }).catch(fail);
    };
    const submitFolderDelete = (path) => {
      const node = findTreeNode(tree, path);
      if (node && countWorkspaces(node) > 0) {
        setErrorText(t("folder.error.notEmpty"));
        return;
      }
      actions.removeFolder(path);
      setDialog(null);
    };
    return { assignSessionSection, assignWorkspaceGroup, copySessionText, findTreeNode, submitFolderDelete, submitFolderNew, submitFolderRename, submitSessionDelete, submitSessionGroupRename, submitSessionRename, submitWorkspaceDelete, submitWorkspaceGroup, submitWorkspaceRename };
  }

  // src/client/browser/tree-view.ts
  function createTreeView(input) {
    const {
      actions,
      tabs,
      archivedFilter,
      canMoveWorkspaceGroup,
      drag,
      expandedMap,
      fail,
      folderDropEvents,
      folderCountsShown,
      folderExpanded,
      folderPulseOf,
      groupedView,
      isUserTitle,
      items,
      list,
      newTabOnClick,
      nodeCountsShown,
      nodePulseOf,
      now,
      open,
      openCtx,
      hidePendingArchived,
      pendingArchived,
      pendingOpen,
      pendingOverview,
      pendingRows,
      phase,
      pinnedList: pinnedList2,
      pinnedSet,
      projectItems,
      recency,
      renderSlot,
      rowStyleOf,
      rowsCounts,
      sectionedSessions,
      sessDropHalf,
      sessionDragEvents,
      sessionDraggable,
      sessionGroupOpen,
      sessionRowOf,
      sessionSectionOf,
      sessionsOf,
      sessionsOpenOf,
      setErrorText,
      sgroupDropEvents,
      sgroupDropInto,
      sortOrder,
      startSession,
      statusPulse,
      statusDots,
      styleEntry,
      t,
      timeDirection,
      timeSorted,
      togglePending,
      hidePendingOverview,
      togglePin,
      tree,
      unarchiveSession,
      ungrouped,
      viewMode,
      visibleItems,
      workspaceDragEvents,
      workspaceGroupDropEvents,
      workspaceGroupOf,
      workspaceGroups,
      workspaceIndexOf,
      workspaceTitleOf,
      wsAllCountsOf,
      wsCountsOf,
      wsDropHalf,
      wsDropInto,
      wsPulseOf,
      pinnedWorkspaceRows,
      toggleWorkspacePin,
      sessionLimitOf,
      loadMoreSessions,
      badges,
      stateFilter,
      archivedOverrideOf
    } = input;
    const currentSessionId = currentSessionIdOf(list);
    const pinnedWorkspaceSet = new Set((pinnedWorkspaceRows || []).map((row) => String(row.workspaceId)));
    const rowKeys = [];
    const renderSessionTree = (workspace, depth) => {
      if (!sessionsOpenOf(workspace.workspaceId)) return [];
      const rows = sessionsOf(workspace);
      if (rows.length === 0) return [];
      const unpinned = rows.filter((r) => !pinnedSet.has(r.id));
      if (unpinned.length === 0) return [];
      const node = buildSessionTree(unpinned, sortOrder, isUserTitle);
      const countCollapsed = (current) => {
        let total = 0;
        for (const group of current.groups) {
          const open2 = sessionGroupOpen(workspace.workspaceId + "|" + group.path);
          total += open2 ? countCollapsed(group) : countSessionTree(group);
        }
        return total;
      };
      const openTotal = unpinned.length - countCollapsed(node);
      const limit = stateFilter ? 0 : typeof sessionLimitOf === "function" ? sessionLimitOf(workspace.workspaceId) : 0;
      if (!(limit > 0) || openTotal <= limit) return renderSessionNode(node, workspace.workspaceId, depth);
      const budget = { left: limit, used: 0 };
      const out = renderSessionNode(node, workspace.workspaceId, depth, budget);
      if (budget.used >= limit && openTotal > budget.used) {
        const shown = budget.used;
        out.push(E(MoreRows, {
          key: "more-" + workspace.workspaceId,
          remaining: openTotal - shown,
          onMore: () => {
            if (typeof loadMoreSessions === "function") loadMoreSessions(workspace.workspaceId, shown);
          },
          t
        }));
      }
      return out;
    };
    const renderTimeBuckets = (rows, workspaceId, depth) => {
      const buckets = /* @__PURE__ */ new Map();
      for (const key of BUCKET_ORDER) buckets.set(key, []);
      for (const r of rows) buckets.get(bucketOf(r.updatedAt, now)).push(r);
      const direction = timeDirection === "oldest" ? 1 : -1;
      const prefix = workspaceId || "timeline";
      const out = [];
      const bucketKeys = timeDirection === "oldest" ? BUCKET_ORDER.slice().reverse() : BUCKET_ORDER;
      for (const key of bucketKeys) {
        const bucketRows = buckets.get(key);
        if (bucketRows.length === 0) continue;
        out.push(E("div", { key: "bucket-" + prefix + "-" + key, className: "bw-bucket-header" }, t("bucket." + key)));
        const sorted = bucketRows.slice().sort((a, b) => direction * (a.updatedAt - b.updatedAt));
        for (const s of sorted) out.push(renderSessionRow(s, depth, null, { workspaceTag: s.workspaceTag, tagOnHover: true, tooltip: true }));
      }
      return out;
    };
    const renderSessionNode = (node, workspaceId, depth, budget) => {
      const out = [];
      for (const group of node.groups) {
        if (budget && budget.left <= 0) break;
        const key = workspaceId + "|" + group.path;
        const open2 = sessionGroupOpen(key);
        const before = out.length;
        out.push(E(SessionGroupRow, {
          key: "sg-" + key,
          name: group.name,
          depth,
          expanded: open2,
          pulse: statusPulse && !open2 ? nodePulseOf(group) : null,
          counts: nodeCountsShown(key, group),
          count: countSessionTree(group),
          onToggle: () => {
            actions.setSessionGroupExpanded(key, !open2);
          },
          onContextMenu: (e) => openCtx("sgroup", { workspaceId, path: group.path, name: group.name }, e),
          dropInto: sgroupDropInto(workspaceId, group.path),
          dragEvents: sgroupDropEvents(workspaceId, group.path),
          custStyle: rowStyleOf("sgroup:" + workspaceId + "|" + group.path),
          statusDots,
          t
        }));
        if (open2) {
          const inner = renderSessionNode(group, workspaceId, depth + 1, budget);
          if (budget && budget.left <= 0 && inner.length === 0) out.length = before;
          else out.push(...inner);
        }
      }
      for (const s of node.sessions) {
        if (budget && budget.left <= 0) break;
        out.push(renderSessionRow(s, depth, workspaceId, { tooltip: true }));
        if (budget) {
          budget.left -= 1;
          budget.used += 1;
        }
      }
      return out;
    };
    const restoreSession = (id) => {
      if (typeof unarchiveSession !== "function") return;
      Promise.resolve().then(() => unarchiveSession(id)).catch(fail);
    };
    const renderSessionRow = (session, depth, workspaceId, opts) => {
      const o = opts || {};
      const pinned = o.pinned === true || pinnedSet.has(session.id);
      const inTray = o.inTray === true;
      const rowKey = String(session.id) + (o.keySuffix || (inTray ? "-tray" : ""));
      rowKeys.push(rowKey);
      return E(SessionRow, {
        key: rowKey,
        rowKey,
        node: session,
        depth,
        // Ids compare as strings so the row and the collapse relay (model.js)
        // agree on which session is on screen whatever the host hands over.
        current: currentSessionId !== null && currentSessionId === String(session.id),
        now,
        onOpen: (id, event) => {
          if (session.archived) {
            setErrorText(t("session.archivedHint"));
            return;
          }
          const activeNow = tabsActive() || currentSessionId;
          const tabsNow = tabsForClick(tabsSnapshot(), activeNow, id, {
            newTabOnClick: newTabOnClick !== false,
            shift: !!(event && event.shiftKey)
          });
          saveTabs(tabsNow);
          setActiveTab(id);
          open(id);
        },
        onContextMenu: (e) => openCtx("session", session, e),
        // The hover ⋯ button opens exactly the right-click menu.
        onMenu: (e) => openCtx("session", session, e),
        dropHalf: workspaceId && !pinned && !o.sectioned ? sessDropHalf(session.id) : null,
        dragEvents: sessionDraggable(session) && (canMoveWorkspaceGroup || workspaceId && !o.sectioned) ? sessionDragEvents(session, workspaceId, o.sectioned === true) : void 0,
        custStyle: rowStyleOf("session:" + session.id),
        breathing: statusPulse,
        statusDots,
        pinned,
        onTogglePin: session.archived || session.blank ? void 0 : togglePin,
        onLegacyUnarchive: typeof unarchiveSession === "function" ? restoreSession : void 0,
        workspaceTag: o.workspaceTag,
        tagOnHover: o.tagOnHover === true,
        tooltip: o.tooltip === true,
        badges,
        renderSlot,
        t
      });
    };
    const renderWorkspaceEntry = (entry, depth, pulse) => {
      const { workspace } = entry;
      const isPinned = pinnedWorkspaceSet.has(String(workspace.workspaceId));
      const wsRows = sessionsOf(workspace);
      const count = countSessionTree(buildSessionTree(wsRows));
      const pinCount = wsRows.reduce((n, s) => n + (pinnedSet.has(s.id) ? 1 : 0), 0);
      const rows = [E(WorkspaceRow, {
        key: "ws-" + workspace.workspaceId,
        workspace,
        depth,
        count,
        pinCount,
        sessionsOpen: sessionsOpenOf(workspace.workspaceId),
        currentInside: !!(currentSessionId !== null && (workspace.sessionIds || []).includes(currentSessionId)),
        onToggle: () => {
          actions.setSessionsExpanded(workspace.workspaceId, !sessionsOpenOf(workspace.workspaceId));
        },
        // Starting a session force-expands the workspace row: the user must
        // SEE the new session appear, even if the row was collapsed.
        onStart: () => {
          actions.setSessionsExpanded(workspace.workspaceId, true);
          startSession(workspace.workspaceId);
        },
        onContextMenu: (e) => openCtx("workspace", workspace, e),
        // A pinned row sits outside the folder tree, so dragging it has no target
        // the tree model can resolve: no drag affordance on that row.
        dropHalf: isPinned ? null : wsDropHalf(workspace.workspaceId),
        dragEvents: isPinned ? void 0 : workspaceDragEvents(workspace),
        custStyle: rowStyleOf("workspace:" + workspace.workspaceId),
        iconMode: (styleEntry("workspace:" + workspace.workspaceId) || {}).icon || "solid",
        emoji: (styleEntry("workspace:" + workspace.workspaceId) || {}).emoji || null,
        pinned: pinnedWorkspaceSet.has(String(workspace.workspaceId)),
        archivedOverride: typeof archivedOverrideOf === "function" ? archivedOverrideOf(String(workspace.workspaceId)) : null,
        onTogglePin: typeof toggleWorkspacePin === "function" ? () => toggleWorkspacePin(workspace.workspaceId) : void 0,
        badges,
        pulse,
        counts: wsCountsOf(workspace),
        t
      })];
      rows.push(...renderSessionTree(workspace, depth + 1));
      return rows;
    };
    const renderPlainFolder = (node, depth) => {
      if (node.kind === "ws") return renderWorkspaceEntry({ workspace: node.workspace }, depth, wsPulseOf(node.workspace));
      const expanded = folderExpanded(node.path);
      const rows = [E(FolderRow, {
        key: "f-" + node.path,
        node,
        depth,
        expanded,
        onToggle: () => {
          actions.setExpanded(node.path, !expanded);
        },
        onContextMenu: (e) => openCtx("folder", { path: node.path, name: node.name }, e),
        dropInto: wsDropInto(node.path),
        dragEvents: folderDropEvents(node.path),
        custStyle: rowStyleOf("folder:" + node.path),
        iconMode: (styleEntry("folder:" + node.path) || {}).icon || "solid",
        emoji: (styleEntry("folder:" + node.path) || {}).emoji || null,
        pulse: expanded ? null : folderPulseOf(node),
        counts: folderCountsShown(node),
        t
      })];
      if (expanded) {
        for (const child of node.folders) rows.push(...renderPlainFolder(child, depth + 1));
        for (const workspace of node.workspaces) rows.push(...renderWorkspaceEntry({ workspace }, depth + 1, wsPulseOf(workspace)));
      }
      return rows;
    };
    const renderPinnedSection = (rows) => E(
      "div",
      { key: "pinned-section", className: "bw-pinned-section" },
      E(
        "div",
        { className: "bw-pinned-header" },
        E("span", { className: "bw-pin-mark" }, E(PinIcon16, { size: 11 })),
        E("span", null, t("pinned.header")),
        E("span", { className: "bw-row-count" }, String(rows.length))
      ),
      rows.map((s) => renderSessionRow(s, 0, workspaceIndexOf.get(s.id) || void 0, { pinned: true, inTray: true, workspaceTag: s.workspaceTag, tooltip: true }))
    );
    const renderPinnedWorkspaces = (rows) => E(
      "div",
      { key: "pinned-ws-section", className: "bw-pinned-ws-section" },
      E(
        "div",
        { className: "bw-pinned-ws-header" },
        E("span", { className: "bw-pin-mark" }, E(PinIcon16, { size: 11 })),
        E("span", null, t("pinned.workspaces")),
        E("span", { className: "bw-row-count" }, String(rows.length))
      ),
      rows.flatMap((workspace) => renderWorkspaceEntry({ workspace }, 0, wsPulseOf(workspace)))
    );
    const renderPendingSection = (rows) => {
      const open2 = pendingOpen;
      return E(
        "div",
        { key: "pending-section", className: "bw-pending-section" },
        E(
          "div",
          {
            className: "bw-pending-header",
            role: "button",
            tabIndex: 0,
            "aria-expanded": open2,
            title: t("pending.toggle"),
            onClick: () => togglePending(!open2),
            onKeyDown: (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                togglePending(!open2);
              }
            }
          },
          E("span", { className: "bw-chevron" + (open2 ? " bw-chevron-open" : "") }, icon("IconTriangleRightFill14", 14)),
          E("span", { className: "bw-pending-title" }, t("pending.header")),
          // Archived rows only appear when the switch says so; the tag explains
          // why they are here instead of leaving the user guessing.
          pendingArchived ? E("button", {
            type: "button",
            className: "bw-pending-flag",
            title: t("view.pendingArchived"),
            onClick: (event) => {
              event.stopPropagation();
              hidePendingArchived();
            }
          }, t("pending.archivedBadge")) : null,
          E("span", { className: "bw-row-count" }, String(rows.length)),
          E("button", {
            type: "button",
            className: "bw-icon-btn bw-pending-hide",
            "aria-label": t("pending.hide"),
            title: t("pending.hide"),
            onClick: (event) => {
              event.stopPropagation();
              hidePendingOverview();
            }
          }, icon("IconCloseOutline16", 12))
        ),
        open2 ? rows.map((row) => {
          const workspaceId = workspaceIndexOf.get(row.id);
          return renderSessionRow(row, 0, workspaceId, {
            workspaceTag: workspaceId ? workspaceTitleOf(workspaceId) : "",
            tagOnHover: true,
            tooltip: true,
            keySuffix: "-pending"
          });
        }) : null
      );
    };
    const pinnedTray = [];
    if (Array.isArray(pinnedList2) && pinnedList2.length > 0 && list) {
      for (const rawId of pinnedList2) {
        const id = String(rawId);
        const row = sessionRowOf(id);
        if (!row || row.archived) continue;
        const wsId = workspaceIndexOf.get(id);
        row.workspaceTag = wsId !== void 0 ? workspaceTitleOf(wsId) : "";
        pinnedTray.push(row);
      }
    }
    const sectionRowsOf = (groupId) => orderRows(sectionedSessions.filter((row) => sessionSectionOf(row.id) === groupId && !pinnedSet.has(row.id)), sortOrder);
    const renderSectionedSession = (row) => renderSessionRow(row, 0, workspaceIndexOf.get(row.id), {
      sectioned: true,
      workspaceTag: workspaceTitleOf(workspaceIndexOf.get(row.id)),
      tooltip: true
    });
    const groupCountsOf = (groupId, members) => {
      const counts = emptyCounts();
      for (const workspace of members) mergeCounts(counts, wsAllCountsOf(workspace));
      mergeCounts(counts, rowsCounts(sectionRowsOf(groupId)));
      return counts;
    };
    const renderCustomWorkspaceGroups = () => {
      const rows = [];
      for (const group of workspaceGroups) {
        const members = visibleItems.filter((workspace) => workspaceGroupOf(workspace.workspaceId) === group.id);
        const looseRows = sectionRowsOf(group.id);
        if (archivedFilter === "only" && members.length === 0 && looseRows.length === 0) continue;
        const groupTree = buildWorkspaceList(members, recency);
        const expanded = expandedMap["workspace-group:" + group.id] !== false;
        rows.push(E(WorkspaceGroupRow, {
          key: "workspace-group-" + group.id,
          group,
          expanded,
          onToggle: () => {
            actions.setExpanded("workspace-group:" + group.id, !expanded);
          },
          onContextMenu: (event) => openCtx("wgroup", group, event),
          dropInto: drag !== null && drag.over && drag.over.kind === "wgroup" && drag.over.target === group.id,
          dragEvents: workspaceGroupDropEvents(group.id),
          counts: groupCountsOf(group.id, members),
          t
        }));
        if (expanded) {
          for (const workspace of groupTree.workspaces) rows.push(...renderWorkspaceEntry({ workspace }, 0, wsPulseOf(workspace)));
          for (const row of looseRows) rows.push(renderSectionedSession(row));
        }
      }
      return rows;
    };
    const renderProjectsHeader = () => {
      const looseRows = sectionRowsOf("");
      if (workspaceGroups.length === 0 && looseRows.length === 0) return [];
      if (archivedFilter === "only" && projectItems.length === 0 && looseRows.length === 0) return [];
      const group = { id: "", name: t("wgroup.projects") };
      return [E(WorkspaceGroupRow, {
        key: "workspace-group-projects",
        group,
        onContextMenu: (event) => openCtx("wgroup", group, event),
        dropInto: drag !== null && drag.over && drag.over.kind === "wgroup" && drag.over.target === "",
        dragEvents: workspaceGroupDropEvents(""),
        counts: groupCountsOf("", projectItems),
        t
      })];
    };
    let bodyRows = [];
    if (timeSorted || viewMode === "flat") {
      const timelineRows = [];
      const included = /* @__PURE__ */ new Set();
      const append = (row) => {
        if (included.has(row.id) || pinnedSet.has(row.id)) return;
        included.add(row.id);
        const workspaceId = workspaceIndexOf.get(row.id);
        row.workspaceTag = workspaceId !== void 0 ? workspaceTitleOf(workspaceId) : "";
        timelineRows.push(row);
      };
      for (const workspace of items || []) for (const row of sessionsOf(workspace, true)) append(row);
      for (const row of ungrouped) append(row);
      if (pinnedTray.length > 0) bodyRows.push(renderPinnedSection(pinnedTray));
      if (timeSorted) {
        for (const row of renderTimeBuckets(timelineRows, null, 0)) bodyRows.push(row);
      } else {
        for (const row of orderRows(timelineRows, sortOrder)) {
          bodyRows.push(renderSessionRow(row, 0, null, { workspaceTag: row.workspaceTag, tagOnHover: true, tooltip: true }));
        }
      }
    } else {
      if (pinnedTray.length > 0) bodyRows.push(renderPinnedSection(pinnedTray));
      if ((pinnedWorkspaceRows || []).length > 0) bodyRows.push(renderPinnedWorkspaces(pinnedWorkspaceRows));
      bodyRows.push(...renderCustomWorkspaceGroups(), ...renderProjectsHeader());
      for (const folder of tree.folders) bodyRows.push(...renderPlainFolder(folder, 0));
      for (const workspace of tree.workspaces) bodyRows.push(...renderWorkspaceEntry({ workspace }, 0, wsPulseOf(workspace)));
      for (const row of sectionRowsOf("")) bodyRows.push(renderSectionedSession(row));
      if (ungrouped.length > 0) {
        const plainUn = ungrouped.filter((s) => sessionSectionOf(s.id) === null && !pinnedSet.has(s.id));
        if (plainUn.length > 0) {
          bodyRows.push(E("div", { key: "ungrouped-label", className: "bw-header-title", style: { padding: "10px 6px 2px" } }, t("group.ungrouped")));
        }
        for (const s of plainUn) bodyRows.push(renderSessionRow(s, 0, null, { tooltip: true }));
      }
    }
    if (pendingOverview && pendingRows.length > 0) bodyRows.unshift(renderPendingSection(pendingRows));
    const isEmpty = bodyRows.length === 0;
    if (isEmpty) {
      let emptyText = t("empty.sessions");
      if (phase === "pending") emptyText = "\u2026";
      else if (archivedFilter === "only") emptyText = t("empty.archived");
      else if (groupedView && visibleItems.length === 0) emptyText = t("empty");
      bodyRows = [E(
        "div",
        { key: "empty", className: "bw-empty" },
        E("div", null, emptyText),
        archivedFilter !== "show" && phase !== "pending" ? E(BTN, { variant: "outline", onClick: () => actions.setArchivedFilter("show") }, t("empty.showAll")) : null
      )];
    }
    return { bodyRows, isEmpty, pinnedTray, rowKeys, renderCustomWorkspaceGroups, renderPinnedSection, renderPlainFolder, renderProjectsHeader, renderSectionedSession, renderSessionNode, renderSessionRow, renderSessionTree, renderTimeBuckets, renderWorkspaceEntry, restoreSession, sectionRowsOf };
  }

  // src/client/tabs-strip.ts
  var tabsHost = { openSessionMenu: null };
  function useTabsSurface(showTabs) {
    const useIsoLayoutEffect = typeof React.useLayoutEffect === "function" ? React.useLayoutEffect : React.useEffect;
    useIsoLayoutEffect(() => {
      if (typeof document === "undefined") return void 0;
      const root = document.documentElement;
      if (showTabs) delete root.dataset.bwTabsOff;
      else root.dataset.bwTabsOff = "1";
      return () => {
        delete root.dataset.bwTabsOff;
      };
    }, [showTabs]);
  }
  function useTabs() {
    const [tabs, setTabs] = React.useState(() => tabsSnapshot());
    React.useEffect(() => subscribeTabs(() => setTabs(tabsSnapshot())), []);
    return tabs;
  }
  function usePinnedTabs() {
    const [pinned, setPinned] = React.useState(() => pinnedTabsSnapshot());
    React.useEffect(() => subscribeTabs(() => setPinned(pinnedTabsSnapshot())), []);
    return pinned;
  }
  var NO_ARCHIVED = [];
  function useTabSync(sessions, useWorkspaces) {
    const workspaces = typeof useWorkspaces === "function" ? useWorkspaces((s) => s) : null;
    const archivedIds = workspaces && Array.isArray(workspaces.archivedSessionIds) ? workspaces.archivedSessionIds : NO_ARCHIVED;
    React.useEffect(() => {
      const current = currentSessionIdOf(sessions);
      if (!current) return;
      const previous = reportSyncedSession(current);
      setActiveTab(current);
      const byId = sessions && sessions.byId ? sessions.byId : null;
      const archived = new Set(archivedIds.map(String));
      const lands = previous !== current && !!(byId && byId[current] && byId[current].blank);
      const workspaceSwitch = lands && takeWorkspaceSwitch();
      saveTabs(reconcileTabs(tabsSnapshot(), current, previous, {
        isBlank: (id) => !!(byId && byId[id] && byId[id].blank),
        isArchived: (id) => archived.has(String(id)),
        workspaceSwitch
      }));
    }, [sessions, archivedIds]);
  }
  var NO_OVERFLOW = { overflowing: false, canLeft: false, canRight: false };
  var sameOverflow = (left, right) => left.overflowing === right.overflowing && left.canLeft === right.canLeft && left.canRight === right.canRight;
  var isChipNode = (node) => !!node && typeof node.className === "string" && node.className.split(/\s+/).indexOf("bw-tab") !== -1;
  function useStripOverflow(stripRef, deps) {
    const [state2, setState] = React.useState(() => NO_OVERFLOW);
    const measure = () => {
      const el = stripRef.current;
      if (!el) return;
      const next = {
        overflowing: el.scrollWidth > el.clientWidth + 1,
        canLeft: el.scrollLeft > 1,
        canRight: el.scrollLeft + el.clientWidth < el.scrollWidth - 1
      };
      setState((previous) => sameOverflow(previous, next) ? previous : next);
    };
    React.useLayoutEffect(() => {
      measure();
      const el = stripRef.current;
      if (!el || typeof el.addEventListener !== "function") return void 0;
      const observer = typeof ResizeObserver === "function" ? new ResizeObserver(() => measure()) : null;
      if (observer) {
        observer.observe(el);
        for (const node of Array.from(el.children || [])) if (isChipNode(node)) observer.observe(node);
      }
      el.addEventListener("scroll", measure, { passive: true });
      return () => {
        el.removeEventListener("scroll", measure);
        if (observer) observer.disconnect();
      };
    }, deps);
    React.useEffect(() => {
      if (typeof window === "undefined" || typeof window.addEventListener !== "function") return void 0;
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }, []);
    return state2;
  }
  function useRevealActive(stripRef, sessionId, tabCount, minWidth, maxWidth) {
    React.useLayoutEffect(() => {
      const reveal = () => {
        const el = stripRef.current;
        if (!el || typeof el.querySelector !== "function") return;
        const chip = el.querySelector('[data-bw-active="1"]');
        if (!chip || typeof chip.getBoundingClientRect !== "function") return;
        const delta = scrollDeltaFor(el.getBoundingClientRect(), chip.getBoundingClientRect(), 6);
        if (delta) el.scrollLeft += delta;
      };
      reveal();
      if (typeof setTimeout !== "function") return void 0;
      const timer = setTimeout(reveal, 120);
      return () => clearTimeout(timer);
    }, [sessionId, tabCount, minWidth, maxWidth]);
  }
  function useWheelScroll(stripRef) {
    React.useEffect(() => {
      const el = stripRef.current;
      if (!el || typeof el.addEventListener !== "function") return void 0;
      const onWheel = (event) => {
        if (el.scrollWidth <= el.clientWidth + 1) return;
        const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
        if (!delta) return;
        const before = el.scrollLeft;
        el.scrollLeft = before + delta;
        if (el.scrollLeft !== before && typeof event.preventDefault === "function") event.preventDefault();
      };
      el.addEventListener("wheel", onWheel, { passive: false });
      return () => el.removeEventListener("wheel", onWheel);
    }, []);
  }
  function useStripFill(barRef, deps) {
    const [room, setRoom] = React.useState(0);
    const measure = () => {
      const bar = barRef.current;
      if (!bar || typeof document === "undefined" || typeof bar.getBoundingClientRect !== "function") return;
      const header = typeof bar.closest === "function" ? bar.closest("header[data-window-drag]") : document.querySelector("header[data-window-drag]");
      if (!header || typeof header.getBoundingClientRect !== "function") return;
      const barRect = bar.getBoundingClientRect();
      const headerRect = header.getBoundingClientRect();
      if (!barRect.width || !headerRect.width) return;
      let gridItem = bar;
      while (gridItem && gridItem.parentElement && gridItem.parentElement !== header) gridItem = gridItem.parentElement;
      const leadingRight = gridItem && gridItem !== bar ? gridItem.getBoundingClientRect().right : barRect.right;
      let limit = 0;
      for (const node of Array.from(header.querySelectorAll("*"))) {
        if (bar === node || typeof bar.contains === "function" && bar.contains(node)) continue;
        if (typeof node.contains === "function" && node.contains(bar)) continue;
        const rect = node.getBoundingClientRect();
        if (rect.width < 8 || rect.height < 8) continue;
        if (rect.bottom <= barRect.top + 2 || rect.top >= barRect.bottom - 2) continue;
        if (typeof getComputedStyle === "function") {
          const style = getComputedStyle(node);
          if (style.visibility === "hidden" || style.display === "none" || style.opacity === "0") continue;
        }
        if (rect.left <= leadingRight + 8 && rect.right >= headerRect.right - 40) continue;
        if (headerRect.right - rect.right > 120) continue;
        if (rect.left <= barRect.left + 8) continue;
        if (!limit || rect.left < limit) limit = rect.left;
      }
      const next = stripFillWidth(limit, barRect.left, headerRect.width, 0, 100);
      setRoom((previous) => previous === next ? previous : next);
    };
    React.useLayoutEffect(() => {
      measure();
      if (typeof setTimeout !== "function") return void 0;
      const timers = [80, 300, 900].map((delay) => setTimeout(measure, delay));
      return () => {
        for (const timer of timers) clearTimeout(timer);
      };
    }, deps);
    React.useEffect(() => {
      if (typeof window === "undefined" || typeof window.addEventListener !== "function") return void 0;
      const onResize = () => measure();
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }, []);
    return room;
  }
  var CHIPS_TOP_VAR = "--bw-chips-top";
  function useChipsAfterNav(enabled) {
    const useIsoLayoutEffect = typeof React.useLayoutEffect === "function" ? React.useLayoutEffect : React.useEffect;
    useIsoLayoutEffect(() => {
      if (typeof document === "undefined") return void 0;
      let header = null;
      let nav = null;
      let headerObserver = null;
      let navObserver = null;
      let chipsObserver = null;
      let headerTreeObserver = null;
      let bodyObserver = null;
      let observedChips = null;
      let timers = [];
      let stopped = false;
      let applied = null;
      let retrying = false;
      const RETRY_DELAYS = [40, 90, 180, 350, 650, 1e3, 1500, 2200];
      let retryIndex = 0;
      const clearTimers = () => {
        for (const timer of timers) clearTimeout(timer);
        timers = [];
      };
      const observeChips = (chips) => {
        if (chipsObserver) {
          chipsObserver.disconnect();
          chipsObserver = null;
        }
        observedChips = chips;
        if (!chips || typeof ResizeObserver !== "function") return;
        chipsObserver = new ResizeObserver(() => requestMeasure());
        chipsObserver.observe(chips);
      };
      const watchHeaderTree = (node) => {
        if (headerTreeObserver) headerTreeObserver.disconnect();
        if (typeof MutationObserver !== "function") return;
        headerTreeObserver = new MutationObserver(() => {
          if (stopped || !node.isConnected) return;
          if (node.querySelector('[class*="_headerActions"]') !== observedChips) requestMeasure();
        });
        headerTreeObserver.observe(node, { childList: true, subtree: true });
      };
      const bind = (next) => {
        if (headerObserver) headerObserver.disconnect();
        if (navObserver) navObserver.disconnect();
        header = next;
        nav = next.querySelector('[class*="_tabs"]');
        watchHeaderTree(next);
        observeChips(next.querySelector('[class*="_headerActions"]'));
        if (typeof ResizeObserver !== "function") return;
        headerObserver = new ResizeObserver(() => requestMeasure());
        headerObserver.observe(next);
        if (nav) {
          navObserver = new ResizeObserver(() => requestMeasure());
          navObserver.observe(nav);
        }
      };
      const place = () => {
        if (stopped) return true;
        const current = document.querySelector("header[data-window-drag]");
        if (!current) return false;
        if (current !== header) bind(current);
        const chips = current.querySelector('[class*="_headerActions"]');
        if (!chips) {
          observeChips(null);
          return false;
        }
        if (chips !== observedChips) observeChips(chips);
        if (!nav) {
          nav = current.querySelector('[class*="_tabs"]');
          if (!nav) return false;
        }
        const head = current.getBoundingClientRect();
        const chipsHeight = chips.getBoundingClientRect().height;
        const row = nav.getBoundingClientRect();
        if (!head.height || !row.height || chipsHeight <= 0) return false;
        const maxTop = Math.max(0, head.height - chipsHeight);
        const top = Math.max(0, Math.min(maxTop, Math.round(row.top + row.height / 2 - head.top - chipsHeight / 2)));
        if (top !== applied) {
          current.style.setProperty(CHIPS_TOP_VAR, top + "px");
          applied = top;
        }
        return true;
      };
      let frame = 0;
      const requestMeasure = () => {
        if (stopped) return;
        if (typeof requestAnimationFrame !== "function") {
          measure();
          return;
        }
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          measure();
        });
      };
      const measure = () => {
        if (stopped) return;
        if (place()) {
          retryIndex = 0;
          return;
        }
        scheduleRetry();
      };
      const scheduleRetry = () => {
        if (stopped || retrying) return;
        if (retryIndex >= RETRY_DELAYS.length) return;
        retrying = true;
        const delay = RETRY_DELAYS[retryIndex++];
        timers.push(setTimeout(() => {
          retrying = false;
          if (stopped) return;
          if (!place()) scheduleRetry();
          else retryIndex = 0;
        }, delay));
      };
      if (!enabled) {
        const current = document.querySelector("header[data-window-drag]");
        if (current) current.style.removeProperty(CHIPS_TOP_VAR);
        return void 0;
      }
      measure();
      if (typeof MutationObserver === "function" && document.body) {
        bodyObserver = new MutationObserver(() => {
          if (stopped) return;
          const current = document.querySelector("header[data-window-drag]");
          if (current && current !== header) requestMeasure();
        });
        bodyObserver.observe(document.body, { childList: true, subtree: false });
      }
      window.addEventListener("resize", requestMeasure);
      return () => {
        stopped = true;
        if (frame && typeof cancelAnimationFrame === "function") cancelAnimationFrame(frame);
        clearTimers();
        if (headerObserver) headerObserver.disconnect();
        if (navObserver) navObserver.disconnect();
        if (chipsObserver) chipsObserver.disconnect();
        if (headerTreeObserver) headerTreeObserver.disconnect();
        if (bodyObserver) bodyObserver.disconnect();
        window.removeEventListener("resize", requestMeasure);
        const current = document.querySelector("header[data-window-drag]");
        if (current) current.style.removeProperty(CHIPS_TOP_VAR);
      };
    }, [enabled]);
  }
  function TabsOverflowMenu(props) {
    const { tabs, activeId, titleOf, stateOf, statusDots, t, anchor, onSelect, onClose, onCloseTab, onContextMenu } = props;
    const menuRef = React.useRef(null);
    const [cursor, setCursor] = React.useState(() => {
      const at = activeId === null ? -1 : tabs.indexOf(activeId);
      return at < 0 ? 0 : at;
    });
    React.useEffect(() => {
      const node = menuRef.current;
      if (node && typeof node.focus === "function") node.focus();
    }, []);
    const viewportWidth = typeof window === "undefined" ? 0 : window.innerWidth || 0;
    const viewportHeight = typeof window === "undefined" ? 0 : window.innerHeight || 0;
    const style = anchor ? {
      top: Math.round(anchor.bottom + 6) + "px",
      right: Math.max(8, Math.round(viewportWidth - anchor.right)) + "px",
      maxHeight: Math.max(160, viewportHeight - Math.round(anchor.bottom) - 14) + "px"
    } : void 0;
    const activeIndex = tabs.length === 0 ? -1 : Math.min(Math.max(cursor, 0), tabs.length - 1);
    const onKeyDown = (event) => {
      const key = event && event.key;
      if (key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (key === "ArrowDown" || key === "ArrowUp") {
        if (!tabs.length) return;
        event.preventDefault();
        const step = key === "ArrowDown" ? 1 : -1;
        setCursor((current) => (Math.min(Math.max(current, 0), tabs.length - 1) + step + tabs.length) % tabs.length);
        return;
      }
      if (key === "Home" || key === "End") {
        if (!tabs.length) return;
        event.preventDefault();
        setCursor(key === "Home" ? 0 : tabs.length - 1);
        return;
      }
      if (key === "Enter" || key === " ") {
        const id = tabs[activeIndex];
        if (!id) return;
        event.preventDefault();
        onSelect(id);
      }
    };
    return E(
      "div",
      { className: "bw-tabs-menu-layer" },
      E("div", { className: "bw-tabs-menu-overlay", onClick: onClose }),
      E(
        "div",
        {
          ref: menuRef,
          className: "bw-tabs-menu",
          role: "menu",
          "aria-label": t("tabs.menu"),
          tabIndex: -1,
          style,
          onKeyDown
        },
        E("div", { className: "bw-tabs-menu-head" }, t("tabs.menuCount", { n: tabs.length })),
        E(
          "div",
          { className: "bw-tabs-menu-list" },
          tabs.map((id, index) => {
            const active = id === activeId;
            const state2 = stateOf(id);
            const pinned = isTabPinned(id);
            return E(
              "div",
              {
                key: id,
                className: cls("bw-tabs-menu-row", active && "bw-tabs-menu-row-active", index === activeIndex && "bw-tabs-menu-row-cursor"),
                role: "menuitem",
                "aria-current": active ? "true" : "false",
                "data-bw-tab-id": id,
                onMouseEnter: () => setCursor(index),
                onClick: () => onSelect(id),
                onContextMenu: (event) => {
                  if (!onContextMenu) return;
                  event.preventDefault();
                  event.stopPropagation();
                  onContextMenu(id, event);
                }
              },
              statusDots ? state2 ? E(StatusDot, { state: state2, label: t("tabs." + state2) }) : E("span", { className: "bw-tabs-menu-dot", "aria-hidden": "true" }) : null,
              pinned ? E("span", { className: "bw-tab-pin", "aria-hidden": "true" }, E(PinIcon16, { size: 10 })) : null,
              E("span", { className: "bw-tabs-menu-label" }, titleOf(id)),
              active ? E(CheckIcon16, { size: 13, className: "bw-tabs-menu-check" }) : null,
              pinned ? null : E("button", {
                type: "button",
                className: "bw-tabs-menu-close",
                "aria-label": t("tabs.close"),
                title: t("tabs.close"),
                onClick: (event) => {
                  event.stopPropagation();
                  onCloseTab(event, id);
                }
              }, "\xD7")
            );
          })
        ),
        E("div", { className: "bw-tabs-menu-hint" }, t("tabs.menuHint"))
      )
    );
  }
  function TabsStrip(props) {
    const { useSessions, useSessionStatus, useWorkspaces, useStore, t, open, newSession } = props;
    const prefs = typeof useStore === "function" ? useStore((s) => s.prefs) || {} : {};
    const workspaceItems = typeof useWorkspaces === "function" ? useWorkspaces((s) => s.items) : null;
    const showTabs = prefs.showTabs !== false;
    const minWidth = tabWidth("minTabWidth", prefs.minTabWidth);
    const maxWidth = tabWidth("maxTabWidth", prefs.maxTabWidth);
    const statusDots = prefs.statusDots !== false;
    useTabsSurface(showTabs);
    useChipsAfterNav(showTabs);
    const stored = useTabs();
    const pinnedIds = new Set(usePinnedTabs());
    const { draggingId, eventsFor } = useTabReorder({
      onReorder: (fromId, toId) => {
        saveTabs(moveTab(tabsSnapshot(), fromId, toId));
      }
    });
    const sessions = typeof useSessions === "function" ? useSessions((s) => s) : null;
    useTabSync(sessions, useWorkspaces);
    const statuses = typeof useSessionStatus === "function" ? useSessionStatus((s) => s) : null;
    const bound = props.sessionId === void 0 || props.sessionId === null ? null : String(props.sessionId);
    const liveCurrent = currentSessionIdOf(sessions);
    const sessionId = liveCurrent || tabsActive() || bound || null;
    const tabs = stored.length ? stored : sessionId ? [sessionId] : [];
    const barRef = React.useRef(null);
    const stripRef = React.useRef(null);
    const moreRef = React.useRef(null);
    const anchorRef = React.useRef(null);
    const [menuOpen, setMenuOpen] = React.useState(false);
    const [hovered, setHovered] = React.useState({ id: "", cwd: "" });
    const hoverBranch = useGitBranch(hovered.cwd);
    const overflow = useStripOverflow(stripRef, [tabs.length, sessionId, showTabs, minWidth, maxWidth]);
    const roomWidth = useStripFill(barRef, [tabs.length, sessionId, showTabs, minWidth, maxWidth]);
    useRevealActive(stripRef, sessionId, tabs.length, minWidth, maxWidth);
    useWheelScroll(stripRef);
    React.useEffect(() => {
      if (menuOpen && !overflow.overflowing) setMenuOpen(false);
    }, [menuOpen, overflow.overflowing]);
    React.useEffect(() => {
      if (!menuOpen || typeof window === "undefined") return void 0;
      const close = () => setMenuOpen(false);
      window.addEventListener("resize", close);
      return () => window.removeEventListener("resize", close);
    }, [menuOpen]);
    if (sessions === null && typeof useSessions !== "function") return null;
    if (!showTabs) return null;
    if (tabs.length === 0 && typeof newSession !== "function") return null;
    const titleOf = (id) => {
      const summary = sessions && sessions.byId ? sessions.byId[id] : void 0;
      return sessionTitleOf(summary, t) || id;
    };
    const chipProjectOf = (id) => {
      const summary = sessions && sessions.byId ? sessions.byId[id] : void 0;
      const entries = Array.isArray(workspaceItems) ? workspaceItems : [];
      let workspaceId = "";
      for (const entry of entries) {
        if (!entry || !Array.isArray(entry.sessionIds)) continue;
        if (entry.sessionIds.some((sid) => String(sid) === String(id))) {
          workspaceId = String(entry.workspaceId || "");
          break;
        }
      }
      const workspace = workspaceId ? entries.find((entry) => entry && String(entry.workspaceId) === workspaceId) : void 0;
      const name = workspace ? String(workspace.title || "").split("/").pop() || workspace.leaf || "" : "";
      const cwd = String(summary && summary.cwd || workspace && workspace.path || "").trim();
      return { name, cwd };
    };
    const statusFieldsOf = (id) => {
      const status = statuses && typeof statuses.get === "function" ? statuses.get(id) : void 0;
      const summary = sessions && sessions.byId ? sessions.byId[id] : void 0;
      return {
        pending: status && status.pendingInteraction ? status.pendingInteraction.kind : void 0,
        running: status ? status.running === true : !!(summary && summary.running),
        completed: status ? status.completionUnread === true : !!(summary && summary.completed),
        failed: failedTurnOf(summary)
      };
    };
    const chipStatusOf = (id) => {
      const fields = statusFieldsOf(id);
      const state2 = sessionStateOf(fields, sessionId === id);
      if (state2 === null) return { label: t("status.idle"), color: IDLE_DOT };
      if (state2 === "warning") return { label: t("status." + (fields.pending === "plan-review" ? "planReview" : fields.pending || "approval")), color: PULSE_COLORS.warning };
      if (state2 === "ongoing") return { label: t("status.running"), color: PULSE_COLORS.ongoing };
      if (state2 === "failed") return { label: t("status.failed"), color: PULSE_COLORS.failed };
      return { label: t("status.completed"), color: PULSE_COLORS.done };
    };
    const chipTipState = React.useRef({ id: "", cwd: "" });
    const chipCardOf = () => {
      const id = hovered.id;
      if (!id) return null;
      const summary = sessions && sessions.byId ? sessions.byId[id] : void 0;
      const project = chipProjectOf(id);
      const updatedAt = Number(summary && summary.updatedAt) > 0 ? Number(summary.updatedAt) : 0;
      const now = Date.now();
      const status = chipStatusOf(id);
      return E(SessionHoverCard, {
        title: titleOf(id),
        path: abbreviateHome(project.cwd),
        ago: updatedAt > 0 ? agoLabel(updatedAt, now, t, ui.relativeTime) : "",
        absolute: updatedAt > 0 ? new Date(updatedAt).toLocaleString() : "",
        branch: hoverBranch,
        statusLabel: status.label,
        dotColor: status.color,
        tag: project.name || null,
        archived: false,
        t
      });
    };
    const chipTip = useHoverTip({
      content: chipCardOf,
      delayMs: 300,
      gap: 6,
      maxWidth: 244,
      prefer: "below",
      onShow: () => {
        if (chipTipState.current.cwd) branchCache.ensure([chipTipState.current.cwd]);
      }
    });
    const stateOf = (id) => sessionStateOf(statusFieldsOf(id), sessionId === id);
    const switchTo = (id) => {
      setActiveTab(id);
      if (typeof open === "function" && id !== sessionId) open(id);
    };
    const closeOne = (event, id) => {
      event.stopPropagation();
      event.preventDefault();
      if (isTabPinned(id)) return;
      const result = closeTab(tabs, id, sessionId);
      saveTabs(result.tabs);
      if (result.next) switchTo(result.next);
    };
    const chipOf = (id) => {
      const strip = stripRef.current;
      if (!strip || typeof strip.children === "undefined") return null;
      for (const node of Array.from(strip.children)) {
        if (node && typeof node.getAttribute === "function" && node.getAttribute("data-bw-tab-id") === id) return node;
      }
      return null;
    };
    const moveSelection = (id, key) => {
      const at = tabs.indexOf(id);
      const step = key === "ArrowRight" ? 1 : key === "ArrowLeft" ? -1 : 0;
      if (!step || at < 0) return false;
      const next = tabs[at + step];
      if (!next) return false;
      switchTo(next);
      const focusNext = () => {
        const node = chipOf(next);
        if (node && typeof node.focus === "function") node.focus();
      };
      const schedule = (fn, delay) => typeof setTimeout === "function" ? setTimeout(fn, delay) : fn();
      if (typeof requestAnimationFrame === "function") requestAnimationFrame(focusNext);
      else schedule(focusNext, 0);
      schedule(focusNext, 80);
      return true;
    };
    const openMenu = () => {
      const node = moreRef.current;
      anchorRef.current = node && typeof node.getBoundingClientRect === "function" ? node.getBoundingClientRect() : null;
      setMenuOpen((current) => !current);
    };
    return E(
      "div",
      {
        ref: barRef,
        className: "bw-tabbar",
        "data-bw-overflow": overflow.overflowing ? "1" : "0",
        // Measured room to the header utilities; undefined keeps the CSS fallback.
        style: roomWidth > 0 ? { maxWidth: roomWidth + "px" } : void 0
      },
      StyleNode(),
      E(
        "div",
        {
          ref: stripRef,
          className: "bw-tabs",
          style: { "--bw-tab-min": minWidth + "px", "--bw-tab-max": maxWidth + "px" },
          role: "tablist",
          "aria-label": t("tabs.label"),
          "data-bw-tabs": String(tabs.length),
          "data-bw-fade-left": overflow.canLeft ? "1" : "0",
          "data-bw-fade-right": overflow.canRight ? "1" : "0"
        },
        tabs.map((id) => {
          const active = sessionId === id;
          const state2 = stateOf(id);
          const title = titleOf(id);
          const chipPinned = pinnedIds.has(id);
          const activeStyle = active ? { boxShadow: "inset 0 -2px 0 var(--dsw-alias-brand-primary, #5b8def)" } : void 0;
          return E(
            "div",
            {
              key: id,
              className: cls("bw-tab", active && "bw-tab-active", chipPinned && "bw-tab-pinned", draggingId === id && "bw-tab-dragging"),
              "data-bw-active": active ? "1" : "0",
              "data-bw-tab-id": id,
              role: "tab",
              tabIndex: active ? 0 : -1,
              "aria-selected": active,
              // The plugin bubble replaces the native tooltip here (a native title
              // would double up); the chip's own label text still names it for AT.
              draggable: true,
              style: activeStyle,
              // One bubble for the whole strip: the hovered chip becomes its anchor.
              onMouseEnter: (event) => {
                const ref = chipTip.attach.ref;
                if (ref && typeof ref === "object") ref.current = event.currentTarget;
                const project = chipProjectOf(id);
                chipTipState.current = { id, cwd: project.cwd };
                setHovered((previous) => previous.id === id && previous.cwd === project.cwd ? previous : { id, cwd: project.cwd });
                chipTip.attach.onMouseEnter(event);
              },
              onMouseLeave: chipTip.attach.onMouseLeave,
              onClick: () => switchTo(id),
              // Middle click closes, the way every browser tab strip does.
              onAuxClick: (event) => {
                if (event.button === 1) closeOne(event, id);
              },
              onKeyDown: (event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  switchTo(id);
                  return;
                }
                moveSelection(id, event.key);
              },
              onContextMenu: (event) => {
                if (!tabsHost.openSessionMenu) return;
                event.preventDefault();
                event.stopPropagation();
                tabsHost.openSessionMenu(id, event);
              },
              // The spread re-declares `draggable` (eventsFor always arms it) and still
              // wins at runtime; the wide record view keeps TS from flagging the repeat.
              ...eventsFor(id)
            },
            statusDots ? state2 ? E(StatusDot, { state: state2, label: t("tabs." + state2) }) : E("span", { className: "bw-tab-dot", "aria-hidden": "true" }) : null,
            chipPinned ? E("span", { className: "bw-tab-pin", "aria-hidden": "true" }, E(PinIcon16, { size: 10 })) : null,
            E("span", { className: "bw-tab-label", style: active ? { color: "var(--dsw-alias-brand-primary, #5b8def)", fontWeight: 600 } : void 0 }, title),
            chipPinned ? null : E("button", {
              type: "button",
              className: "bw-tab-close",
              draggable: false,
              "aria-label": t("tabs.close"),
              title: t("tabs.close"),
              onClick: (event) => closeOne(event, id)
            }, "\xD7")
          );
        })
      ),
      // "New session" sits at the end of the row, outside the scrolling list, so it
      // is reachable no matter how many chips are open or where the row is scrolled
      // to. It is the same shell entry point the workspace + and Ctrl+N use: no
      // workspace id is passed, so the shell creates the blank session in the
      // current (else most recent) workspace, and the strip's blank-session rule
      // gives it its own chip.
      typeof newSession === "function" ? E("button", {
        type: "button",
        className: "bw-tabs-new",
        "aria-label": t("session.new"),
        title: t("session.new"),
        onClick: (event) => {
          event.stopPropagation();
          newSession();
        }
      }, E(PlusIcon16, { size: 14 })) : null,
      overflow.overflowing ? E("button", {
        ref: moreRef,
        type: "button",
        className: cls("bw-tabs-more", menuOpen && "bw-tabs-more-open"),
        "aria-haspopup": "menu",
        "aria-expanded": menuOpen,
        "aria-label": t("tabs.menu"),
        title: t("tabs.menuCount", { n: tabs.length }),
        onClick: openMenu
      }, E(ChevronDownIcon16, { size: 13 })) : null,
      menuOpen ? E(TabsOverflowMenu, {
        tabs,
        activeId: sessionId,
        titleOf,
        stateOf,
        statusDots,
        t,
        anchor: anchorRef.current,
        onSelect: (id) => {
          setMenuOpen(false);
          switchTo(id);
        },
        onClose: () => setMenuOpen(false),
        onCloseTab: (event, id) => closeOne(event, id),
        onContextMenu: tabsHost.openSessionMenu ? (id, event) => {
          setMenuOpen(false);
          if (tabsHost.openSessionMenu) tabsHost.openSessionMenu(id, event);
        } : null
      }) : null,
      // Shared bubble, rendered last so it floats above the row.
      chipTip.bubble
    );
  }

  // src/client/workspace-switch.ts
  var ORIGINAL = /* @__PURE__ */ Symbol.for("cordis.original");
  function rawServiceOf(value) {
    const raw = value === null || value === void 0 ? void 0 : value[ORIGINAL];
    return raw !== null && typeof raw === "object" ? raw : value;
  }
  function installWorkspaceSwitchHook(uiWorkspace) {
    if (uiWorkspace === null || typeof uiWorkspace !== "object") return () => {
    };
    const raw = rawServiceOf(uiWorkspace);
    if (typeof raw.openWorkspace !== "function") return () => {
    };
    const callOpen = uiWorkspace.openWorkspace;
    const callStart = typeof uiWorkspace.startSession === "function" ? uiWorkspace.startSession : null;
    const ownOpen = Object.hasOwn(raw, "openWorkspace") ? raw.openWorkspace : null;
    const ownStart = Object.hasOwn(raw, "startSession") ? raw.startSession : null;
    let starting = 0;
    const wrappedOpen = function(...args) {
      if (starting === 0) markWorkspaceSwitch();
      return callOpen.apply(this, args);
    };
    const wrappedStart = callStart === null ? null : function(...args) {
      clearWorkspaceSwitch();
      starting += 1;
      try {
        return callStart.apply(this, args);
      } finally {
        starting -= 1;
      }
    };
    raw.openWorkspace = wrappedOpen;
    if (wrappedStart !== null) raw.startSession = wrappedStart;
    let installed = true;
    return () => {
      if (!installed) return;
      installed = false;
      if (raw.openWorkspace === wrappedOpen) {
        if (ownOpen === null) delete raw.openWorkspace;
        else raw.openWorkspace = ownOpen;
      }
      if (wrappedStart !== null && raw.startSession === wrappedStart) {
        if (ownStart === null) delete raw.startSession;
        else raw.startSession = ownStart;
      }
    };
  }

  // src/client/browser/menu.ts
  function createMenu(input) {
    const {
      actions,
      archiveSession,
      archivedFilter,
      assignSessionSection,
      assignWorkspaceGroup,
      automaticSort,
      copySessionText,
      ctx,
      deleteAvailable,
      deleting,
      fail,
      forkSession,
      items,
      keyOf,
      openDirectory,
      pendingArchived,
      pendingOverview,
      pinnedSet,
      refreshPage,
      renameSession,
      restoreSession,
      setCtx,
      setCtxSubmenu,
      setCustomize,
      setDialog,
      setDrag,
      setFlowOpen,
      setFlowParent,
      storeFolders,
      t,
      timeDirection,
      timeSorted,
      togglePendingArchived,
      togglePendingOverview,
      toggleSessionPin,
      unarchiveSession,
      viewMode,
      workspaceArchivedOf,
      pinnedWorkspaceSet,
      toggleWorkspacePin
    } = input;
    const isPinnedSession = (id) => pinnedSet.has(String(id));
    const ctxItems = () => {
      if (ctx === null) return [];
      if (ctx.kind === "view") {
        const choice = (id, label, checked, disabled = false) => ({
          id,
          label: t(label),
          role: "menuitemradio",
          checked,
          disabled,
          leading: checked ? icon("IconCheckOutline16", 14) : null
        });
        const items2 = [{ heading: t("view.grouping") }];
        for (const mode of VIEW_MODES) items2.push(choice("view-" + mode, "view." + mode, viewMode === mode));
        items2.push({ sep: true }, { heading: t("view.sort") });
        items2.push(choice("view-sort-manual", "view.sort.manual", !automaticSort, timeSorted));
        items2.push(choice("view-sort-latest", "view.sort.latest", automaticSort, timeSorted));
        if (timeSorted) {
          for (const dir of ["latest", "oldest"]) items2.push(choice("view-dir-" + dir, "view.time." + dir, timeDirection === dir));
        }
        items2.push({ sep: true }, { heading: t("view.filter") });
        for (const filter of ARCHIVED_FILTERS) items2.push(choice("view-filter-" + filter, "view.filter." + filter, archivedFilter === filter));
        items2.push({ sep: true }, {
          id: "view-pending",
          label: t("view.pending"),
          role: "menuitemcheckbox",
          checked: pendingOverview,
          leading: pendingOverview ? icon("IconCheckOutline16", 14) : null
        });
        items2.push({
          id: "view-pending-archived",
          label: t("view.pendingArchived"),
          role: "menuitemcheckbox",
          checked: pendingArchived,
          leading: pendingArchived ? icon("IconCheckOutline16", 14) : null
        });
        return items2;
      }
      if (ctx.kind === "folder") {
        const items2 = [
          { id: "new-subfolder", label: t("menu.newSubfolder") },
          { id: "new-subworkspace", label: t("menu.newSubWorkspace") },
          { id: "rename-folder", label: t("menu.renameFolder") }
        ];
        if (storeFolders.includes(ctx.payload.path)) items2.push({ id: "remove-folder", label: t("menu.removeFolder"), danger: true });
        items2.push({ sep: true });
        items2.push({ id: "customize", label: t("custom.title") });
        return items2;
      }
      if (ctx.kind === "workspace") {
        const workspaceId = String(ctx.payload.workspaceId);
        const pinned = pinnedWorkspaceSet.has(workspaceId);
        const override = workspaceArchivedOf(workspaceId);
        const wsChoice = (id, label, checked) => ({
          id,
          label: t(label),
          role: "menuitemradio",
          checked,
          leading: checked ? icon("IconCheckOutline16", 14) : null
        });
        const menu = [
          { id: "rename", label: t("menu.rename"), leading: icon("IconEditOutline16", 14) },
          { id: "group-workspace", label: t("wgroup.menu"), leading: icon("IconFolderOpenOutline16", 14), submenu: true }
        ];
        if (typeof toggleWorkspacePin === "function") {
          menu.push({ id: "pin-workspace", label: pinned ? t("menu.unpinWorkspace") : t("menu.pinWorkspace"), leading: E(PinIcon16, { size: 14 }) });
        }
        menu.push(
          { sep: true },
          { heading: t("view.filter") },
          wsChoice("ws-filter-follow", "wsFilter.follow", override === null),
          wsChoice("ws-filter-hide", "view.filter.hide", override === "hide"),
          wsChoice("ws-filter-show", "view.filter.show", override === "show"),
          wsChoice("ws-filter-only", "view.filter.only", override === "only"),
          { sep: true },
          { id: "delete", label: t("menu.delete"), leading: icon("IconTrashOutline16", 14), danger: true },
          { id: "customize", label: t("custom.title"), leading: icon("IconPersonalizationOutline16", 14) }
        );
        return menu;
      }
      if (ctx.kind === "wgroup") {
        const items2 = [{ id: "new-workspace-group", label: t("wgroup.new"), leading: icon("IconPlusOutline16", 14) }];
        if (ctx.payload.id) items2.push(
          { sep: true },
          { id: "rename-workspace-group", label: t("wgroup.rename"), leading: icon("IconEditOutline16", 14) },
          { id: "delete-workspace-group", label: t("wgroup.delete"), leading: icon("IconTrashOutline16", 14), danger: true }
        );
        return items2;
      }
      if (ctx.kind === "session") {
        const isPinned = pinnedSet.has(ctx.payload.id);
        const items2 = [];
        if (ctx.payload.archived) items2.push({ id: "unarchive", label: t("menu.unarchive"), leading: icon("IconArchiveOutline20", 14), disabled: typeof unarchiveSession !== "function" });
        else items2.push(
          { id: "rename", label: t("menu.renameSession"), leading: icon("IconEditOutline16", 14), disabled: typeof renameSession !== "function" },
          { id: "archive", label: t("menu.archiveSession"), leading: icon("IconArchiveOutline20", 14), disabled: typeof archiveSession !== "function" }
        );
        items2.push(
          { id: "group-session", label: t("wgroup.menu"), leading: icon("IconListPenOutline16", 14), submenu: true },
          { id: "delete-session", label: t("menu.deleteSession"), leading: icon("IconTrashOutline16", 14), danger: true, disabled: !deleteAvailable || ctx.payload.blank || deleting, hint: !deleteAvailable ? t("menu.deleteUnavailable") : void 0 },
          { sep: true },
          { id: "open-directory", label: t("menu.openDirectory"), leading: icon("IconFolderOpenOutline16", 14), disabled: !ctx.payload.cwd || typeof openDirectory !== "function" },
          { id: "copy-directory", label: t("menu.copyDirectory"), leading: icon("IconCopyOutline16", 14), disabled: !ctx.payload.cwd },
          { id: "copy-id", label: t("menu.copySessionId"), leading: icon("IconLinkOutline16", 14) }
        );
        if (!ctx.payload.archived) items2.push(
          { sep: true },
          { id: "fork", label: t("menu.fork"), leading: icon("IconBranchOutline16", 14), disabled: ctx.payload.blank || typeof forkSession !== "function" }
        );
        if (!ctx.payload.archived && typeof toggleSessionPin === "function") items2.push(
          { id: "pin", label: isPinned ? t("menu.unpin") : t("menu.pin"), leading: E(PinIcon16, { size: 14 }) }
        );
        items2.push(
          { sep: true },
          { id: "customize", label: t("custom.title"), leading: icon("IconPersonalizationOutline16", 14) },
          { sep: true },
          { id: "refresh", label: t("menu.refresh"), leading: icon("IconRefreshOutline16", 14), shortcut: "Ctrl+R", disabled: typeof refreshPage !== "function" }
        );
        return items2;
      }
      return [
        { id: "rename-sgroup", label: t("menu.renameSgroup") },
        { sep: true },
        { id: "customize", label: t("custom.title") }
      ];
    };
    const handleCtxPick = (id) => {
      const current = ctx;
      if (current === null) return;
      if (id.startsWith("assign-workspace-group:") && current.kind === "workspace") {
        assignWorkspaceGroup(current.payload.workspaceId, id.slice("assign-workspace-group:".length));
        setCtxSubmenu(null);
        setCtx(null);
        return;
      }
      if (id.startsWith("assign-session-section:") && current.kind === "session") {
        assignSessionSection(current.payload.id, id.slice("assign-session-section:".length));
        setCtxSubmenu(null);
        setCtx(null);
        return;
      }
      if (id === "follow-workspace" && current.kind === "session") {
        assignSessionSection(current.payload.id, null);
        setCtxSubmenu(null);
        setCtx(null);
        return;
      }
      if (id === "new-workspace-group") {
        setDialog({
          kind: "wgroup-new",
          workspaceId: current.kind === "workspace" ? current.payload.workspaceId : void 0,
          sessionId: current.kind === "session" ? current.payload.id : void 0
        });
        setCtxSubmenu(null);
        setCtx(null);
        return;
      }
      setCtxSubmenu(null);
      if (current.kind === "view" && id === "view-pending") {
        togglePendingOverview();
        setCtx(null);
        return;
      }
      if (current.kind === "view" && id === "view-pending-archived") {
        togglePendingArchived();
        setCtx(null);
        return;
      }
      if (current.kind === "view" && id.startsWith("view-")) {
        const mode = id.slice("view-".length);
        if (VIEW_MODES.includes(mode)) actions.setViewMode(mode);
        else if (id.startsWith("view-dir-")) actions.setTimeDirection(id.slice("view-dir-".length));
        else if (id.startsWith("view-sort-") && !timeSorted) actions.setSortOrder(id.slice("view-sort-".length));
        else if (id.startsWith("view-filter-")) actions.setArchivedFilter(id.slice("view-filter-".length));
        setCtx(null);
        setDrag(null);
        return;
      }
      if (current.kind === "workspace" && id === "pin-workspace") {
        if (typeof toggleWorkspacePin === "function") toggleWorkspacePin(String(current.payload.workspaceId));
        setCtx(null);
        return;
      }
      if (current.kind === "workspace" && id.startsWith("ws-filter-")) {
        const kind2 = id.slice("ws-filter-".length);
        actions.setWorkspaceArchived(String(current.payload.workspaceId), kind2 === "follow" ? null : kind2);
        setCtx(null);
        return;
      }
      if (id === "customize") {
        const payload2 = current.payload;
        let name = payload2.name;
        if (current.kind === "workspace") name = payload2.title || payload2.leaf;
        else if (current.kind === "session") name = payload2.title;
        setCustomize({ kind: current.kind, entryKey: keyOf(current.kind, payload2), name });
        setCtx(null);
        return;
      }
      const { kind, payload } = current;
      setCtx(null);
      if (kind === "folder" && id === "new-subfolder") setDialog({ kind: "folder-new", parentPath: payload.path });
      else if (kind === "folder" && id === "new-subworkspace") {
        setFlowParent(payload.path);
        setFlowOpen(true);
      } else if (kind === "folder" && id === "rename-folder") setDialog({ kind: "folder-rename", path: payload.path });
      else if (kind === "folder" && id === "remove-folder") setDialog({ kind: "folder-delete", path: payload.path });
      else if (kind === "workspace" && id === "rename") setDialog({ kind: "ws-rename", workspace: payload });
      else if (kind === "workspace" && id === "delete") setDialog({ kind: "ws-delete", workspace: payload });
      else if (kind === "wgroup" && id === "rename-workspace-group") setDialog({ kind: "wgroup-rename", groupId: payload.id, name: payload.name });
      else if (kind === "wgroup" && id === "delete-workspace-group") setDialog({ kind: "wgroup-delete", group: payload });
      else if (kind === "sgroup" && id === "rename-sgroup") setDialog({ kind: "sgroup-rename", target: payload });
      else if (kind === "session" && id === "pin" && typeof toggleSessionPin === "function") toggleSessionPin(payload.id, isPinnedSession(payload.id));
      else if (kind === "session" && id === "rename") setDialog({ kind: "sess-rename", session: payload });
      else if (kind === "session" && id === "fork") {
        Promise.resolve().then(() => forkSession(payload.id)).catch((error) => fail(messageOf(error)));
      } else if (kind === "session" && id === "unarchive") restoreSession(payload.id);
      else if (kind === "session" && id === "archive") {
        Promise.resolve().then(() => archiveSession(payload.id)).catch(fail);
      } else if (kind === "session" && id === "delete-session" && deleteAvailable && !payload.blank && !deleting) setDialog({ kind: "sess-delete", session: payload });
      else if (kind === "session" && id === "open-directory" && payload.cwd) {
        Promise.resolve().then(() => openDirectory(payload.cwd)).catch((error) => fail(messageOf(error)));
      } else if (kind === "session" && id === "copy-directory" && payload.cwd) copySessionText(payload.cwd, "copy.directory.done");
      else if (kind === "session" && id === "copy-id") copySessionText(payload.id, "copy.sessionId.done");
      else if (kind === "session" && id === "refresh" && typeof refreshPage === "function") refreshPage();
    };
    return { ctxItems, handleCtxPick };
  }

  // src/client/ui/directory-browser.ts
  function DirectoryBrowser(props) {
    const { listDirectory, createDirectory, onPicked, onCancel, t } = props;
    const [listing, setListing] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState("");
    const [showHidden, setShowHidden] = React.useState(false);
    const [folderDraft, setFolderDraft] = React.useState(null);
    const [creating, setCreating] = React.useState(false);
    const [createError, setCreateError] = React.useState("");
    const requestSeq = React.useRef(0);
    const alive = React.useRef(true);
    const targetPath = React.useRef(void 0);
    const navigate = (path) => {
      const seq = requestSeq.current + 1;
      requestSeq.current = seq;
      targetPath.current = path;
      setLoading(true);
      setError("");
      setFolderDraft(null);
      setCreateError("");
      listDirectory(path).then((next) => {
        if (!alive.current || seq !== requestSeq.current) return;
        setListing(next);
        setLoading(false);
      }, (reason) => {
        if (!alive.current || seq !== requestSeq.current) return;
        setLoading(false);
        setError(browseFailureText(reason));
      });
    };
    React.useEffect(() => {
      alive.current = true;
      navigate(void 0);
      return () => {
        alive.current = false;
        requestSeq.current += 1;
      };
    }, []);
    const currentPath = listing === null ? "" : listing.path;
    const homePath = listing === null ? "" : listing.home;
    const crumbs = listing === null || !Array.isArray(listing.crumbs) ? [] : listing.crumbs;
    const homeIndex = listing === null ? -1 : crumbs.findIndex((crumb) => crumb.path === homePath);
    const shownCrumbs = listing === null ? [] : homeIndex === -1 ? crumbs : [{ name: t("browse.home"), path: homePath, hidden: false }, ...crumbs.slice(homeIndex + 1)];
    const entries = listing === null || !Array.isArray(listing.entries) ? [] : listing.entries.filter((entry) => showHidden || !entry.hidden);
    const cancelFolder = () => {
      if (creating) return;
      setFolderDraft(null);
      setCreateError("");
    };
    const createFolder = () => {
      if (folderDraft === null || listing === null || typeof createDirectory !== "function" || creating) return;
      const name = folderDraft.trim();
      if (name === "") {
        setCreateError(t("browse.folderEmpty"));
        return;
      }
      setCreating(true);
      setCreateError("");
      createDirectory(listing.path, name).then((created) => {
        if (!alive.current) return;
        setCreating(false);
        setFolderDraft(null);
        navigate(created);
      }, (reason) => {
        if (!alive.current) return;
        setCreating(false);
        setCreateError(browseFailureText(reason));
      });
    };
    const body = E(
      "div",
      { className: "bw-modal-body bw-browse-body" },
      E(
        "div",
        { className: "bw-browse-crumbs", role: "navigation", "aria-label": t("browse.title") },
        shownCrumbs.map((crumb, index) => E(
          "span",
          { key: crumb.path + ":" + index, className: "bw-browse-crumb-seat" },
          index > 0 ? E("span", { className: "bw-browse-crumb-sep", "aria-hidden": true }, "/") : null,
          E("button", {
            type: "button",
            className: cls("bw-browse-crumb", index === shownCrumbs.length - 1 && "bw-browse-crumb-current"),
            disabled: loading,
            onClick: () => navigate(crumb.path)
          }, crumb.name)
        ))
      ),
      E("div", { className: "bw-path-echo", title: currentPath }, currentPath),
      error !== "" ? E(
        "div",
        { className: "bw-browse-error", role: "alert" },
        E("div", { className: "bw-error-text" }, error),
        E(
          "div",
          { className: "bw-browse-error-actions" },
          E(BTN, { variant: "outline", className: "bw-btn-sm", onClick: () => navigate(targetPath.current) }, t("browse.retry"))
        )
      ) : null,
      E(
        "div",
        { className: "bw-browse-list", role: "list" },
        loading ? E("div", { className: "bw-hint" }, t("browse.loading")) : null,
        !loading && error === "" && entries.length === 0 ? E("div", { className: "bw-hint" }, t("browse.empty")) : null,
        !loading && error === "" ? entries.map((entry) => E(
          "div",
          { key: entry.path, className: "bw-browse-row-seat", role: "listitem" },
          E(
            "button",
            {
              type: "button",
              className: "bw-picker-row bw-browse-row",
              disabled: loading,
              onClick: () => navigate(entry.path)
            },
            E("span", { className: "bw-picker-check" }, icon("IconFolderClose16", 14)),
            E("span", { className: "bw-picker-row-label" }, entry.name),
            E("span", { className: "bw-browse-row-arrow", "aria-hidden": true }, icon("IconChevronRightOutline14", 12))
          )
        )) : null
      ),
      listing !== null && listing.truncated === true ? E("div", { className: "bw-hint" }, t("browse.truncated")) : null,
      E(
        "div",
        { className: "bw-browse-tools" },
        typeof createDirectory === "function" ? E(BTN, {
          variant: "outline",
          className: "bw-btn-sm",
          disabled: loading || creating,
          onClick: () => {
            setFolderDraft("");
            setCreateError("");
          }
        }, t("browse.newFolder")) : null,
        E("button", {
          type: "button",
          className: cls("bw-browse-hidden", showHidden && "bw-browse-hidden-on"),
          "aria-pressed": showHidden,
          onClick: () => setShowHidden((value) => !value)
        }, t("browse.showHidden")),
        E("span", { className: "bw-browse-spacer" }),
        E("span", { className: "bw-hint" }, t("browse.pickHint"))
      ),
      folderDraft !== null ? E(
        "div",
        { className: "bw-browse-new" },
        E("input", {
          className: "bw-input",
          value: folderDraft,
          autoFocus: true,
          placeholder: t("browse.folderName"),
          disabled: creating,
          onChange: (event) => {
            setFolderDraft(event.target.value);
            setCreateError("");
          },
          onKeyDown: (event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              event.stopPropagation();
              createFolder();
            }
            if (event.key === "Escape") {
              event.preventDefault();
              event.stopPropagation();
              cancelFolder();
            }
          }
        }),
        E(BTN, { variant: "primary", className: "bw-btn-sm", disabled: creating || folderDraft.trim() === "", onClick: createFolder }, creating ? t("browse.creating") : t("browse.create")),
        E(BTN, { variant: "outline", className: "bw-btn-sm", disabled: creating, onClick: cancelFolder }, t("cancel"))
      ) : null,
      createError !== "" ? E("div", { className: "bw-browse-error", role: "alert" }, E("div", { className: "bw-error-text" }, createError)) : null
    );
    const footer = E(
      "div",
      { className: "bw-modal-actions" },
      E(BTN, { variant: "outline", onClick: onCancel, disabled: creating }, t("cancel")),
      E(BTN, {
        variant: "primary",
        onClick: () => {
          if (currentPath !== "") onPicked(currentPath);
        },
        disabled: loading || creating || error !== "" || currentPath === ""
      }, t("browse.open"))
    );
    return E(ui.Modal, {
      open: true,
      onClose: () => {
        if (!creating) onCancel();
      },
      closeLabel: t("close"),
      title: t("browse.title"),
      footer
    }, body, StyleNode());
  }

  // src/client/ui/flow.ts
  var FlowBoundary = null;
  var flowBoundaryOf = () => {
    if (FlowBoundary === null) {
      FlowBoundary = class FlowBoundary extends React.Component {
        state;
        props;
        constructor(props) {
          super(props);
          this.state = { failed: false };
        }
        static getDerivedStateFromError() {
          return { failed: true };
        }
        componentDidCatch(error, info) {
          console.error("[dsh-workspace-plus] shipped directory flow failed to render", error, info);
          try {
            if (typeof this.props.onFail === "function") this.props.onFail();
          } catch {
          }
        }
        render() {
          return this.state.failed ? null : this.props.children;
        }
      };
    }
    return FlowBoundary;
  };
  function BetterFlow(props) {
    const { open, busy, onPicked, onCancel, onError, createWorkspace, renameWorkspace, pickDirectory, listDirectory, createDirectory, useWorkspaces, useStore, autoColor, t, readOfficialFlow } = props;
    const initialParent = props.initialParent || "";
    const actions = props.actions;
    const [phase, setPhase] = React.useState("idle");
    const [pickedPath, setPickedPath] = React.useState("");
    const [parentInput, setParentInput] = React.useState("");
    const [sectionPick, setSectionPick] = React.useState(null);
    const [sectionOpen, setSectionOpen] = React.useState(false);
    const [sectionNewOpen, setSectionNewOpen] = React.useState(false);
    const [sectionDraft, setSectionDraft] = React.useState("");
    const [sectionError, setSectionError] = React.useState("");
    const [pathOpen, setPathOpen] = React.useState(false);
    const sectionBoxRef = React.useRef(null);
    const pathBoxRef = React.useRef(null);
    const sectionTriggerRef = React.useRef(null);
    const pathAnchorRef = React.useRef(null);
    const officialRef = React.useRef(readOfficialFlow);
    officialRef.current = readOfficialFlow;
    const snapshotItems = typeof useWorkspaces === "function" ? useWorkspaces((s) => s.items) : [];
    const storeFolders = folderPaths(typeof useStore === "function" ? useStore((s) => s.folders) : void 0);
    const storedSections = typeof useStore === "function" ? useStore((s) => s.workspaceGroups) || [] : [];
    const sections = React.useMemo(() => Array.isArray(storedSections) ? storedSections.slice().sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "zh")) : [], [storedSections]);
    const canAssignSection = !!(actions && typeof actions.assignWorkspaceGroup === "function");
    const officialFlow = phase === "flow" && typeof readOfficialFlow === "function" ? readOfficialFlow() : null;
    React.useEffect(() => {
      if (phase === "flow" && officialFlow === null) onCancel();
    }, [phase, officialFlow]);
    React.useEffect(() => {
      if (!open) {
        setPhase("idle");
        setPickedPath("");
        setParentInput("");
        setSectionPick(null);
        setSectionOpen(false);
        setSectionNewOpen(false);
        setSectionDraft("");
        setSectionError("");
        setPathOpen(false);
        return;
      }
      const official = typeof officialRef.current === "function" ? officialRef.current() : null;
      if (official !== null) {
        setPhase("flow");
        return;
      }
      let alive = true;
      setPhase("picking");
      Promise.resolve().then(() => pickDirectory()).then((path) => {
        if (!alive) return;
        if (!path) {
          onCancel();
          return;
        }
        setPickedPath(String(path));
        setParentInput(initialParent);
        setPhase("picked");
      }).catch((reason) => {
        if (!alive) return;
        if (typeof listDirectory === "function" && isBrowseOnlyPicker(reason)) {
          setPhase("browsing");
          return;
        }
        setPhase("idle");
        onError(messageOf(reason));
      });
      return () => {
        alive = false;
      };
    }, [open]);
    React.useEffect(() => {
      if (!open) return;
      const onPointerDown = (event) => {
        const node = event.target;
        if (!(node instanceof Node)) return;
        if (sectionBoxRef.current && sectionBoxRef.current.contains(node)) return;
        if (pathBoxRef.current && pathBoxRef.current.contains(node)) return;
        setSectionOpen(false);
        setPathOpen(false);
      };
      document.addEventListener("pointerdown", onPointerDown);
      return () => document.removeEventListener("pointerdown", onPointerDown);
    }, [open]);
    if (!open) return null;
    if (phase === "flow") {
      if (officialFlow === null) return null;
      const Boundary = flowBoundaryOf();
      return E(Boundary, {
        key: "bw-official-flow",
        onFail: () => {
          setPhase("idle");
          onCancel();
        }
      }, E(officialFlow.component, {
        ...officialFlow.face,
        open: true,
        busy: busy === true,
        onPicked: (path) => {
          if (path === null || path === void 0 || path === "") {
            onCancel();
            return;
          }
          setPickedPath(String(path));
          setParentInput(initialParent);
          setPhase("picked");
        },
        onCancel,
        onError: (reason) => {
          if (typeof listDirectory === "function" && isBrowseOnlyPicker(reason)) {
            setPhase("browsing");
            return;
          }
          setPhase("idle");
          onError(typeof reason === "string" ? reason : messageOf(reason));
        }
      }));
    }
    if (phase === "browsing") {
      if (typeof listDirectory !== "function") return null;
      return E(DirectoryBrowser, {
        listDirectory,
        createDirectory,
        onPicked: (path) => {
          setPickedPath(String(path));
          setParentInput(initialParent);
          setPhase("picked");
        },
        onCancel,
        t
      });
    }
    if (phase !== "picked" && phase !== "submitting") return null;
    const folderOptions = (() => {
      const set = new Set(storeFolders);
      for (const w of snapshotItems || []) {
        const segs = splitTitleSegs(w.title);
        for (let i = 1; i < segs.length; i++) set.add(segs.slice(0, i).join("/"));
      }
      return Array.from(set).sort((a, b) => a.localeCompare(b, "zh"));
    })();
    const submitting = phase === "submitting" || busy === true;
    const previewTitle = (() => {
      const prefix = normPath(parentInput);
      const base = basename(pickedPath);
      return prefix !== "" ? prefix + "/" + base : base;
    })();
    const typedPath = normPath(parentInput);
    const pathFilter = parentInput.trim().toLocaleLowerCase();
    const visibleFolders = (pathFilter === "" ? folderOptions : folderOptions.filter((option) => option.toLocaleLowerCase().indexOf(pathFilter) !== -1)).slice(0, 60);
    const canCreatePath = typedPath !== "" && folderOptions.indexOf(typedPath) === -1;
    const consumeEscape = (event, close) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      close();
    };
    const openListKeys = (event, isOpen, open2) => {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      if (isOpen) {
        const box = event.currentTarget.closest(".bw-field");
        const row = box ? box.querySelector("button.bw-picker-row:not(:disabled)") : null;
        if (row) row.focus();
        return;
      }
      open2();
    };
    const walkListKeys = (event) => {
      if (event.target && event.target.tagName === "INPUT") return;
      if (["ArrowDown", "ArrowUp", "Home", "End"].indexOf(event.key) === -1) return;
      const rows = event.currentTarget.querySelectorAll("button.bw-picker-row:not(:disabled)");
      if (rows.length === 0) return;
      event.preventDefault();
      const current = Array.prototype.indexOf.call(rows, event.target);
      const next = event.key === "Home" ? 0 : event.key === "End" ? rows.length - 1 : current === -1 ? event.key === "ArrowDown" ? 0 : rows.length - 1 : (current + (event.key === "ArrowDown" ? 1 : -1) + rows.length) % rows.length;
      rows[next].focus();
    };
    const pickerRow = (key, label, active, onPick, glyph) => E(
      "button",
      {
        key,
        type: "button",
        role: "option",
        "aria-selected": active === true,
        disabled: submitting,
        className: cls("bw-picker-row", active && "bw-picker-row-on"),
        onClick: onPick
      },
      E("span", { className: "bw-picker-check", "aria-hidden": true }, active ? icon("IconCheckOutline14", 12) : glyph || null),
      E("span", { className: "bw-picker-row-label" }, label)
    );
    const commitNewSection = () => {
      const name = sectionDraft.trim();
      if (name === "") {
        setSectionError(t("flow.section.empty"));
        return;
      }
      if (sections.some((group) => String(group.name || "").toLocaleLowerCase() === name.toLocaleLowerCase())) {
        setSectionError(t("flow.section.exists"));
        return;
      }
      setSectionPick({ name, isNew: true });
      setSectionNewOpen(false);
      setSectionDraft("");
      setSectionError("");
      setSectionOpen(false);
    };
    const confirm = () => {
      if (phase === "submitting") return;
      const prefix = normPath(parentInput);
      const base = basename(pickedPath);
      const fullTitle = prefix !== "" ? prefix + "/" + base : base;
      const section = canAssignSection ? sectionPick : null;
      setPhase("submitting");
      Promise.resolve().then(() => createWorkspace({ path: pickedPath })).then(async (workspace) => {
        try {
          await renameWorkspace(workspace.workspaceId, fullTitle);
        } catch (renameError) {
          onError(messageOf(renameError));
          onCancel();
          return;
        }
        try {
          if (autoColor && actions && typeof actions.setStyling === "function") {
            try {
              actions.setStyling("workspace:" + workspace.workspaceId, { color: autoColorFor("workspace:" + workspace.workspaceId) });
            } catch {
            }
          }
          if (prefix !== "" && actions && typeof actions.addFolder === "function") {
            actions.addFolder(prefix);
            if (autoColor && typeof actions.setStyling === "function") {
              try {
                actions.setStyling("folder:" + prefix, { color: autoColorFor("folder:" + prefix) });
              } catch {
              }
            }
          }
          if (section) {
            if (section.isNew) {
              const groupId = crypto.randomUUID();
              actions.createWorkspaceGroup(groupId, section.name, workspace.workspaceId);
              actions.setExpanded("workspace-group:" + groupId, true);
            } else {
              actions.assignWorkspaceGroup(workspace.workspaceId, section.id);
              actions.setExpanded("workspace-group:" + section.id, true);
            }
          }
        } catch (assignError) {
          onError(messageOf(assignError));
        }
        onCancel();
      }).catch((reason) => {
        onError(messageOf(reason));
        onCancel();
      });
    };
    const body = E(
      "div",
      { className: "bw-modal-body" },
      E(
        "div",
        { className: "bw-field" },
        t("flow.picked"),
        E("div", { className: "bw-path-echo" }, pickedPath)
      ),
      canAssignSection ? E(
        "div",
        {
          className: "bw-field",
          ref: sectionBoxRef,
          // Escape belongs to the OPEN LIST, wherever the keyboard sits inside
          // this field (trigger, list, inline name input) — the dialog's own
          // Escape must not fire while a list is open.
          onKeyDown: (event) => {
            if (sectionOpen) consumeEscape(event, () => setSectionOpen(false));
          }
        },
        t("flow.section"),
        E(
          "div",
          { className: "bw-picker" },
          E(
            "button",
            {
              type: "button",
              className: "bw-picker-trigger",
              disabled: submitting,
              ref: sectionTriggerRef,
              "aria-haspopup": "listbox",
              "aria-expanded": sectionOpen,
              onClick: () => {
                setSectionOpen((v) => !v);
                setSectionNewOpen(false);
                setSectionDraft("");
                setSectionError("");
                setPathOpen(false);
              },
              onKeyDown: (event) => openListKeys(event, sectionOpen, () => setSectionOpen(true))
            },
            E(
              "span",
              { className: cls("bw-picker-value", sectionPick === null && "bw-picker-value-muted") },
              sectionPick === null ? t("flow.section.none") : sectionPick.name
            ),
            E("span", { className: "bw-picker-caret", "aria-hidden": true }, icon("IconChevronDownOutline14", 12))
          ),
          sectionOpen ? E(
            PickerList,
            {
              anchorRef: sectionTriggerRef,
              label: t("flow.section"),
              onKeyDown: walkListKeys
            },
            pickerRow(
              "section:none",
              t("flow.section.none"),
              sectionPick === null,
              () => {
                setSectionPick(null);
                setSectionOpen(false);
              }
            ),
            sections.length > 0 ? E("div", { key: "section:heading", className: "bw-picker-heading" }, t("flow.section.heading")) : null,
            sections.map((group) => pickerRow(
              "section:" + group.id,
              group.name,
              sectionPick !== null && sectionPick.id === group.id,
              () => {
                setSectionPick({ id: group.id, name: group.name });
                setSectionOpen(false);
              }
            )),
            sectionNewOpen ? E(
              "div",
              { key: "section:new-row", className: "bw-picker-new" },
              E("input", {
                className: "bw-input",
                value: sectionDraft,
                placeholder: t("flow.section.name"),
                disabled: submitting,
                autoFocus: true,
                onChange: (event) => {
                  setSectionDraft(event.target.value);
                  setSectionError("");
                },
                onKeyDown: (event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    event.stopPropagation();
                    commitNewSection();
                    return;
                  }
                  consumeEscape(event, () => {
                    setSectionNewOpen(false);
                    setSectionDraft("");
                    setSectionError("");
                  });
                }
              }),
              E("button", {
                type: "button",
                className: "bw-btn bw-btn-primary bw-btn-sm",
                disabled: submitting,
                onClick: commitNewSection
              }, t("confirm"))
            ) : pickerRow(
              "section:new",
              t("flow.section.new"),
              sectionPick !== null && sectionPick.isNew === true,
              () => {
                setSectionNewOpen(true);
                setSectionDraft("");
              },
              icon("IconPlusOutline14", 12)
            ),
            sectionError !== "" ? E("div", { key: "section:error", className: "bw-picker-error" }, sectionError) : null
          ) : null
        ),
        E("div", { className: "bw-hint" }, t("flow.section.hint"))
      ) : null,
      E(
        "div",
        {
          className: "bw-field",
          ref: pathBoxRef,
          // Escape belongs to the OPEN LIST, wherever the keyboard sits inside
          // this field; with no list open it stays the dialog's own Escape.
          onKeyDown: (event) => {
            if (pathOpen) consumeEscape(event, () => setPathOpen(false));
          }
        },
        t("flow.parent"),
        E(
          "div",
          { className: "bw-picker" },
          E(
            "div",
            { className: "bw-field-row", ref: pathAnchorRef },
            E("input", {
              className: "bw-input",
              value: parentInput,
              autoFocus: true,
              placeholder: "web/frontend",
              disabled: submitting,
              onChange: (event) => {
                setParentInput(event.target.value);
                setPathOpen(true);
              },
              // Suggestions open when the field is actually used (typing, a
              // click, or the caret) — an autofocus must not grow the dialog.
              onPointerDown: () => setPathOpen(true),
              onKeyDown: (event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  confirm();
                }
              }
            }),
            E("button", {
              type: "button",
              className: "bw-field-caret",
              disabled: submitting,
              "aria-label": t("flow.parent"),
              "aria-expanded": pathOpen,
              onClick: () => {
                setPathOpen((v) => !v);
                setSectionOpen(false);
              },
              onKeyDown: (event) => openListKeys(event, pathOpen, () => {
                setPathOpen(true);
                setSectionOpen(false);
              })
            }, icon("IconChevronDownOutline14", 12))
          ),
          pathOpen ? E(
            PickerList,
            {
              anchorRef: pathAnchorRef,
              label: t("flow.parent"),
              preferAbove: true,
              onKeyDown: walkListKeys
            },
            pickerRow(
              "path:root",
              t("flow.parent.root"),
              typedPath === "",
              () => {
                setParentInput("");
                setPathOpen(false);
              }
            ),
            folderOptions.length > 0 ? E("div", { key: "path:heading", className: "bw-picker-heading" }, t("flow.parent.heading")) : null,
            visibleFolders.map((option) => pickerRow(
              "path:" + option,
              option,
              typedPath === option,
              () => {
                setParentInput(option);
                setPathOpen(false);
              }
            )),
            canCreatePath ? pickerRow(
              "path:new",
              t("flow.parent.new", { path: typedPath }),
              false,
              () => setPathOpen(false),
              icon("IconPlusOutline14", 12)
            ) : null,
            folderOptions.length === 0 && !canCreatePath ? E("div", { key: "path:empty", className: "bw-picker-empty" }, t("flow.parent.empty")) : null
          ) : null
        ),
        E("div", { className: "bw-hint" }, t("flow.parentHint"))
      ),
      E(
        "div",
        { className: "bw-preview-line" },
        sectionPick !== null && canAssignSection ? t("flow.preview.section", { title: previewTitle, name: sectionPick.name }) : t("flow.preview", { title: previewTitle })
      )
    );
    const footer = E(
      "div",
      { className: "bw-modal-actions" },
      E(BTN, { variant: "outline", onClick: onCancel, disabled: submitting }, t("cancel")),
      E(BTN, { variant: "primary", onClick: confirm, disabled: submitting }, submitting ? t("flow.creating") : t("create"))
    );
    return E(ui.Modal, { open: true, onClose: () => {
      if (!submitting) onCancel();
    }, closeLabel: t("close"), title: t("flow.title"), footer }, body, StyleNode());
  }

  // src/client/customize.ts
  var GLOW_MAX = 14;
  var EMOJI_CHOICES = [
    "\u{1F680}",
    "\u{1F4E6}",
    "\u{1F9E9}",
    "\u{1F4DA}",
    "\u{1F6E0}\uFE0F",
    "\u{1F3A8}",
    "\u{1F41B}",
    "\u{1F4DD}",
    "\u{1F52C}",
    "\u{1F4CA}",
    "\u{1F9EA}",
    "\u2699\uFE0F",
    "\u{1F4A1}",
    "\u{1F512}",
    "\u{1F310}",
    "\u{1F4C1}",
    "\u{1F5C2}\uFE0F",
    "\u{1F9E0}",
    "\u{1F3D7}\uFE0F",
    "\u{1F3AF}",
    "\u2615",
    "\u{1F331}"
  ];
  var ICON_CHOICES = [
    "solid",
    "outline",
    "none",
    "IconProjectAddOutline16",
    "IconBranchOutline16",
    "IconArchiveOutline20",
    "IconCodeOutline16",
    "IconDataOutline16",
    "IconGoalOutline16",
    "IconGlobeOutline14",
    "IconInspectOutline12",
    "IconCopyOutline16",
    "IconLinkOutline16",
    "IconListPenOutline16",
    "IconChecklistOutline14",
    "IconBrowseOutline16",
    "IconDownloadOutline16",
    "IconContextInjectionOutline16",
    "IconCordisPluginOutline14",
    "IconApiOutline14",
    "IconAgentPresetOutline16",
    "IconEnhanceOutline16",
    "IconSkillOutline16",
    "IconSparkle16",
    "IconNewChatOutline16",
    "IconCheckOutline14",
    "IconCheckOutline16",
    "IconChevronDownOutline14",
    "IconChevronLeftOutline14",
    "IconChevronRightOutline14",
    "IconChevronUpOutline14",
    "IconCloseOutline16",
    "IconDarkOutline16",
    "IconEditOutline16",
    "IconEllipsisOutline16",
    "IconFolderClose16",
    "IconFolderOpen16",
    "IconFolderOpenOutline16",
    "IconFullscreenOutline16",
    "IconLightOutline16",
    "IconLinkOutline14",
    "IconLoadingOutline16",
    "IconPanelLeftOutline16",
    "IconPaperclipOutline16",
    "IconPersonalizationOutline16",
    "IconPlayOutline16",
    "IconPauseOutline16",
    "IconPlusOutline16",
    "IconQuestionOutline14",
    "IconQueueOutline14",
    "IconRefreshOutline14",
    "IconRefreshOutline16",
    "IconRightUpOutline14",
    "IconSearchOutline16",
    "IconSendOutline14",
    "IconSendOutline16",
    "IconSettingsOutline14",
    "IconSettingsOutline16",
    "IconShareOutline16",
    "IconStopFill16",
    "IconThinkOutline14",
    "IconThinkOutline16",
    "IconTrashOutline16",
    "IconUserOutline16",
    "IconWarningOutline16",
    "IconLikeOutline16",
    "IconDislikeOutline16",
    "IconFollowsystemOutline16",
    "IconAlarmClockOutline16",
    "IconClockOutline16",
    "IconDatabaseOutline16"
  ];
  function CustomizeDialog({ open, initial: initial2, kind, onChange, onReset, onClose, t }) {
    const allowIcon = kind === "folder" || kind === "workspace";
    const [color, setColor] = React.useState("");
    const [glow, setGlow] = React.useState(0);
    const [iconMode, setIconMode] = React.useState("solid");
    const [emoji, setEmoji] = React.useState("");
    const [weight, setWeight] = React.useState(0);
    const [shadow, setShadow] = React.useState(false);
    const [stroke, setStroke] = React.useState(false);
    React.useEffect(() => {
      if (!open) return;
      setColor(initial2 && initial2.color ? initial2.color : "");
      setGlow(initial2 && initial2.glow ? Number(initial2.glow) || 0 : 0);
      setIconMode(initial2 && initial2.icon ? initial2.icon : "solid");
      setEmoji(initial2 && initial2.emoji ? String(initial2.emoji) : "");
      setWeight(initial2 && initial2.weight ? Number(initial2.weight) || 0 : 0);
      setShadow(initial2 && initial2.shadow === true);
      setStroke(initial2 && initial2.stroke === true);
    }, [open, initial2]);
    if (!open) return null;
    const commit = () => {
      const empty = allowIcon ? color === "" && glow === 0 && iconMode === "solid" && emoji === "" && weight === 0 && !shadow && !stroke : color === "" && glow === 0 && weight === 0 && !shadow && !stroke;
      const style = empty ? null : {
        color,
        glow,
        weight: weight > 0 ? weight : void 0,
        shadow: shadow || void 0,
        stroke: stroke || void 0,
        ...allowIcon ? { icon: iconMode, emoji: emoji || void 0 } : {}
      };
      onChange(style);
      onClose();
    };
    const channels = colorToRgb(color);
    const setChannel = (index, raw) => {
      const n = Math.max(0, Math.min(255, parseInt(raw, 10) || 0));
      const base = channels || [0, 0, 0];
      const next = base.slice();
      next[index] = n;
      setColor(rgbToHex(next[0], next[1], next[2]));
    };
    const previewShadows = [];
    if (glow > 0 && color) previewShadows.push("0 0 " + glow + "px " + color);
    if (shadow) previewShadows.push("1px 1px 2px rgba(0,0,0,.85)");
    return E(
      ui.Modal,
      {
        open: true,
        onClose,
        closeLabel: t("close"),
        title: t("custom.title"),
        footer: E(
          "div",
          { className: "bw-modal-actions" },
          E(BTN, { variant: "outline", onClick: () => {
            onReset();
            onClose();
          } }, t("custom.reset")),
          E(BTN, { variant: "primary", onClick: commit }, t("custom.done"))
        )
      },
      E(
        "div",
        { className: "bw-modal-body" },
        E(
          "div",
          { className: "bw-field" },
          t("custom.color"),
          E(
            "div",
            { className: "bw-dialog-input-row" },
            SWATCHES.map((swatch) => E("button", {
              key: swatch || "none",
              type: "button",
              className: cls("bw-swatch", color === swatch && "bw-swatch-active"),
              style: swatch === "" ? void 0 : { background: swatch },
              "aria-label": swatch === "" ? t("custom.reset") : swatch,
              onClick: () => setColor(swatch)
            })),
            E("input", {
              type: "color",
              className: "bw-color-input",
              value: color || "#5b8def",
              onChange: (e) => setColor(e.target.value)
            })
          ),
          E(
            "div",
            { className: "bw-rgb-row" },
            ["R", "G", "B"].map((label, index) => E(
              "label",
              { key: label, className: "bw-rgb-label" },
              label,
              E("input", {
                type: "number",
                className: "bw-rgb-input",
                min: 0,
                max: 255,
                value: channels ? channels[index] : "",
                placeholder: "\u2014",
                onChange: (e) => setChannel(index, e.target.value)
              })
            ))
          )
        ),
        E(
          "div",
          { className: "bw-field" },
          t("custom.glow"),
          E(
            "div",
            { className: "bw-glow-row" },
            E("input", {
              type: "range",
              className: "bw-slider",
              min: 0,
              max: GLOW_MAX,
              step: 1,
              value: glow,
              "aria-label": t("custom.glow"),
              onChange: (e) => setGlow(Number(e.target.value))
            }),
            E("span", { className: "bw-glow-value" }, glow === 0 ? t("custom.none") : glow + "px")
          )
        ),
        E(
          "div",
          { className: "bw-field" },
          t("custom.weight"),
          E(
            "div",
            { className: "bw-seg" },
            [400, 500, 600, 700].map((wt) => E("button", {
              key: String(wt),
              type: "button",
              className: cls("bw-seg-btn", weight === wt && "bw-seg-btn-active"),
              onClick: () => setWeight(wt)
            }, wt === 400 ? t("custom.weight.regular") : wt === 500 ? t("custom.weight.medium") : wt === 600 ? t("custom.weight.semibold") : t("custom.weight.bold")))
          )
        ),
        E(
          "div",
          { className: "bw-field" },
          t("custom.shadow"),
          E(
            "div",
            { className: "bw-seg" },
            E("button", { type: "button", className: cls("bw-seg-btn", !shadow && "bw-seg-btn-active"), onClick: () => setShadow(false) }, t("custom.none")),
            E("button", { type: "button", className: cls("bw-seg-btn", shadow && "bw-seg-btn-active"), onClick: () => setShadow(true) }, t("settings.on"))
          )
        ),
        // Outline the glyphs themselves: a thin dark stroke keeps a coloured or
        // glowing label legible over a bright wallpaper, which a shadow alone
        // does not do.
        E(
          "div",
          { className: "bw-field" },
          t("custom.stroke"),
          E(
            "div",
            { className: "bw-seg" },
            E("button", { type: "button", className: cls("bw-seg-btn", !stroke && "bw-seg-btn-active"), onClick: () => setStroke(false) }, t("custom.none")),
            E("button", { type: "button", className: cls("bw-seg-btn", stroke && "bw-seg-btn-active"), onClick: () => setStroke(true) }, t("settings.on"))
          )
        ),
        allowIcon ? E(
          "div",
          { className: "bw-field" },
          t("custom.icon"),
          E(
            "div",
            { className: "bw-icon-grid" },
            ICON_CHOICES.map((mode) => E("button", {
              key: mode,
              type: "button",
              className: cls("bw-icon-cell", emoji === "" && iconMode === mode && "bw-icon-cell-active"),
              title: mode === "solid" ? t("custom.icon.solid") : mode === "outline" ? t("custom.icon.outline") : mode,
              "aria-label": mode === "solid" ? t("custom.icon.solid") : mode === "outline" ? t("custom.icon.outline") : mode,
              onClick: () => {
                setIconMode(mode);
                setEmoji("");
              }
            }, mode === "none" ? E("span", { className: "bw-icon-none" }) : iconOf(mode, false)))
          ),
          // An emoji wins over the SVG glyph: it is a complete icon by itself, so
          // picking one clears the SVG choice instead of layering both.
          E(
            "div",
            { className: "bw-emoji-grid" },
            E("button", {
              key: "emoji-none",
              type: "button",
              className: cls("bw-emoji-cell", emoji === "" && "bw-emoji-cell-active"),
              title: t("custom.none"),
              "aria-label": t("custom.none"),
              onClick: () => setEmoji("")
            }, E("span", { className: "bw-icon-none" })),
            EMOJI_CHOICES.map((face) => E("button", {
              key: face,
              type: "button",
              className: cls("bw-emoji-cell", emoji === face && "bw-emoji-cell-active"),
              title: face,
              "aria-label": face,
              onClick: () => setEmoji(face)
            }, E("span", { className: "bw-emoji", "aria-hidden": true }, face)))
          )
        ) : null,
        E(
          "div",
          { className: "bw-field" },
          t("custom.preview"),
          E(
            "div",
            {
              className: "bw-preview",
              style: {
                color: color || void 0,
                fontWeight: weight > 0 ? weight : void 0,
                textShadow: previewShadows.length > 0 ? previewShadows.join(",") : void 0,
                WebkitTextStroke: stroke ? "0.7px rgba(0,0,0,.85)" : void 0,
                paintOrder: stroke ? "stroke fill" : void 0
              }
            },
            allowIcon ? E("span", { className: "bw-preview-icon" }, emoji !== "" ? E("span", { className: "bw-emoji" }, emoji) : iconOf(iconMode, true)) : null,
            E("span", { className: "bw-preview-label" }, t("custom.preview.sample"))
          )
        )
      ),
      StyleNode()
    );
  }

  // src/client/browser/layout.ts
  function createLayout(input) {
    const {
      actions,
      bodyRows,
      createWorkspace,
      ctx,
      ctxItems,
      ctxSubmenu,
      customize,
      deleting,
      deletingRef,
      dialog,
      errorText,
      expandSidebar,
      fail,
      flowOpen,
      flowParent,
      handleCtxPick,
      items,
      notice,
      openSearch,
      ownMenuRoot,
      pickDirectory,
      listDirectory,
      createDirectory,
      readOfficialFlow,
      renameWorkspace,
      rowKeys,
      ready,
      pickStateFilter,
      stateCounts,
      stateFilter,
      sessionSectionOf,
      setCtx,
      setCtxSubmenu,
      setCustomize,
      setDialog,
      setErrorText,
      setFlowOpen,
      setFlowParent,
      styleEntry,
      submitFolderDelete,
      submitFolderNew,
      submitFolderRename,
      submitSessionDelete,
      submitSessionGroupRename,
      submitSessionRename,
      submitWorkspaceDelete,
      submitWorkspaceGroup,
      submitWorkspaceRename,
      shortcutHint,
      t,
      useStore,
      useWorkspaces,
      viewMode,
      wide,
      workspaceGroupOf,
      workspaceGroups,
      workspaceIndexOf,
      density,
      autoColor
    } = input;
    function render() {
      const withHint = (label, id) => {
        const hint = typeof shortcutHint === "function" ? shortcutHint(id) : "";
        return hint === "" ? label : label + " (" + hint + ")";
      };
      const treeList = () => {
        if (ui && typeof ui.AnimatedRows === "function") {
          return E(ui.AnimatedRows, {
            className: "bw-tree",
            role: "tree",
            label: t("title"),
            rowKeys: rowKeys || [],
            ready: ready !== false,
            resetKey: viewMode
          }, bodyRows);
        }
        return E("div", { className: "bw-tree", role: "tree", "aria-label": t("title") }, bodyRows);
      };
      const statusBar = (() => {
        const counts = stateCounts || {};
        const live = STATE_ORDER.filter((state2) => (counts[state2] || 0) > 0);
        if (live.length === 0 && !stateFilter) return null;
        const chip = (state2, count) => {
          const active = stateFilter === state2;
          const label = state2 === null ? t("filter.all") : t("state.short." + state2);
          const text = state2 === null ? label : label + " " + String(count);
          return E(
            "button",
            {
              key: state2 === null ? "all" : state2,
              type: "button",
              className: cls("bw-filter-chip", active && "bw-filter-chip-on"),
              "aria-pressed": active,
              "aria-label": text,
              title: text,
              onClick: () => pickStateFilter(active ? null : state2)
            },
            state2 === null ? null : E("span", { className: "bw-filter-dot", style: { background: PULSE_COLORS[state2] } }),
            E("span", { className: "bw-filter-label" }, label),
            state2 === null ? null : E("span", { className: "bw-filter-count" }, String(count))
          );
        };
        return E(
          "div",
          { className: "bw-filter-bar", role: "group", "aria-label": t("filter.label") },
          chip(null, countsTotal(counts)),
          ...live.map((state2) => chip(state2, counts[state2] || 0))
        );
      })();
      if (!wide) {
        return E(
          "div",
          { className: "bw-rail" },
          StyleNode(),
          E("button", { type: "button", className: "bw-rail-btn", "aria-label": withHint(t("rail.search"), "session.search"), title: withHint(t("rail.search"), "session.search"), onClick: () => {
            expandSidebar();
            openSearch();
          } }, icon("IconSearchOutline16", 18)),
          E("button", { type: "button", className: "bw-rail-btn", "aria-label": withHint(t("rail.add"), "workspace.add"), title: withHint(t("rail.add"), "workspace.add"), onClick: () => {
            expandSidebar();
            setFlowParent("");
            setFlowOpen(true);
          } }, icon("IconProjectAddOutline16", 18))
        );
      }
      const dialogElement = (() => {
        if (dialog === null) return null;
        if (dialog.kind === "wgroup-new" || dialog.kind === "wgroup-rename") return E(TextDialog, {
          key: dialog.kind,
          title: t(dialog.kind === "wgroup-new" ? "wgroup.new.title" : "wgroup.rename"),
          hint: t("wgroup.hint"),
          initial: dialog.name || "",
          onConfirm: (name) => submitWorkspaceGroup(dialog, name),
          onClose: () => setDialog(null),
          t
        });
        if (dialog.kind === "wgroup-delete") return E(ConfirmDialog, {
          key: "wgroup-delete",
          title: t("wgroup.delete"),
          body: t("wgroup.delete.body", { name: dialog.group.name }),
          onConfirm: () => {
            actions.deleteWorkspaceGroup(dialog.group.id);
            setDialog(null);
          },
          onClose: () => setDialog(null),
          t
        });
        if (dialog.kind === "ws-rename") return E(TextDialog, {
          key: "ws-rename",
          title: t("ws.rename.title"),
          hint: t("ws.rename.hint"),
          initial: dialog.workspace.title || dialog.workspace.leaf,
          onConfirm: (v) => submitWorkspaceRename(dialog.workspace, v),
          onClose: () => setDialog(null),
          t
        });
        if (dialog.kind === "ws-delete") return E(ConfirmDialog, {
          key: "ws-delete",
          title: t("ws.delete.title"),
          body: t("ws.delete.body", { name: dialog.workspace.title || dialog.workspace.leaf }),
          onConfirm: () => submitWorkspaceDelete(dialog.workspace),
          onClose: () => setDialog(null),
          t
        });
        if (dialog.kind === "sess-rename") return E(TextDialog, {
          key: "sess-rename",
          title: t("menu.rename"),
          initial: dialog.session.title,
          onConfirm: (v) => submitSessionRename(dialog.session, v),
          onClose: () => setDialog(null),
          t
        });
        if (dialog.kind === "sess-delete") return E(ConfirmDialog, {
          key: "sess-delete",
          title: t("session.delete.title"),
          body: t("session.delete.body", { name: dialog.session.title }),
          confirmLabel: t(deleting ? "session.delete.busy" : "session.delete.confirm"),
          danger: true,
          busy: deleting,
          onConfirm: () => submitSessionDelete(dialog.session),
          onClose: () => {
            if (!deletingRef.current) setDialog(null);
          },
          t
        });
        if (dialog.kind === "sgroup-rename") return E(TextDialog, {
          key: "sgroup-rename",
          title: t("menu.renameSgroup"),
          hint: t("ws.rename.hint"),
          initial: dialog.target.name,
          onConfirm: (v) => submitSessionGroupRename(dialog.target, v),
          onClose: () => setDialog(null),
          t
        });
        if (dialog.kind === "folder-new") return E(TextDialog, {
          key: "folder-new",
          title: t("folder.new.title"),
          hint: t("folder.new.hint"),
          initial: dialog.parentPath ? dialog.parentPath + "/" : "",
          onConfirm: (v) => submitFolderNew(dialog.parentPath || "", v),
          onClose: () => setDialog(null),
          t
        });
        if (dialog.kind === "folder-rename") return E(TextDialog, {
          key: "folder-rename",
          title: t("folder.rename.title"),
          hint: t("folder.rename.hint"),
          initial: dialog.path,
          onConfirm: (v) => submitFolderRename(dialog.path, v),
          onClose: () => setDialog(null),
          t
        });
        if (dialog.kind === "folder-delete") {
          return E(ConfirmDialog, {
            key: "folder-delete",
            title: t("menu.removeFolder"),
            body: t("folder.delete.body", { name: dialog.path }),
            onConfirm: () => submitFolderDelete(dialog.path),
            onClose: () => setDialog(null),
            t
          });
        }
        return null;
      })();
      const flowOwner = {
        open: flowOpen,
        busy: false,
        onPicked: () => {
        },
        onCancel: () => setFlowOpen(false),
        onError: fail
      };
      const viewGlyph = () => {
        if (viewMode === "time") return E(CalendarDaysIcon16, { size: 15 });
        if (viewMode === "flat") return E(ListIcon16, { size: 15 });
        if (viewMode === "workspaces") return icon("IconFolderClose16", 15);
        return E(ListTreeIcon16, { size: 15 });
      };
      const renderCtxItem = (item, index) => {
        if (item.sep) return E("div", { key: "sep-" + index, className: "bw-ctx-sep" });
        if (item.heading) return E("div", { key: "heading-" + index, className: "bw-ctx-heading" }, item.heading);
        let checked;
        if (item.checked !== void 0) checked = String(item.checked);
        let leading = null;
        const iconClass = item.role === "menuitemradio" ? "bw-sort-menu-check" : cls("bw-menu-icon", item.id === "pin" && "bw-menu-pin");
        if (item.leading !== void 0) leading = E("span", { className: iconClass, "aria-hidden": true }, item.leading);
        else if (item.leadingIcon) leading = E("span", { className: iconClass, "aria-hidden": true }, E(item.leadingIcon, { size: 14 }));
        return E("button", {
          key: item.id,
          type: "button",
          className: cls("bw-ctx-item", item.danger && "bw-ctx-danger", item.sub && "bw-ctx-subitem"),
          role: item.role || "menuitem",
          "aria-checked": checked,
          disabled: item.disabled === true,
          title: item.hint,
          "aria-haspopup": item.submenu ? "menu" : void 0,
          "aria-expanded": item.submenu ? ctxSubmenu !== null : void 0,
          onMouseEnter: (event) => {
            if (item.submenu) openSectionMenu(event);
            else if (!item.groupChoice) setCtxSubmenu(null);
          },
          onKeyDown: (event) => {
            if (item.submenu && event.key === "ArrowRight") {
              event.preventDefault();
              openSectionMenu(event);
            }
          },
          onClick: (event) => {
            if (item.submenu) openSectionMenu(event);
            else handleCtxPick(item.id);
          }
        }, leading, E("span", { className: "bw-menu-label" }, item.label), item.submenu ? icon("IconChevronRightOutline14", 14) : null, item.shortcut ? E("span", { className: "bw-menu-shortcut" }, item.shortcut) : null);
      };
      const openSectionMenu = (event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        let x = rect.right + 4;
        if (x + 280 > window.innerWidth - 8) x = rect.left - 284;
        setCtxSubmenu({ x: Math.max(8, x), y: rect.top });
      };
      const sectionMenuItems = () => {
        if (!ctx || ctx.kind !== "workspace" && ctx.kind !== "session") return [];
        const isSession = ctx.kind === "session";
        let currentGroup = workspaceGroupOf(ctx.payload.workspaceId);
        let followsWorkspace = false;
        if (isSession) {
          currentGroup = sessionSectionOf(ctx.payload.id);
          followsWorkspace = currentGroup === null && workspaceIndexOf.has(ctx.payload.id);
          if (currentGroup === null && !followsWorkspace) currentGroup = "";
        }
        const choice = (group) => ({
          id: (isSession ? "assign-session-section:" : "assign-workspace-group:") + group.id,
          label: group.name,
          groupChoice: true,
          role: "menuitemradio",
          checked: currentGroup === group.id,
          leading: currentGroup === group.id ? icon("IconCheckOutline16", 14) : null
        });
        const items2 = [
          ...workspaceGroups.map(choice),
          choice({ id: "", name: t("wgroup.unassigned") })
        ];
        if (isSession && workspaceIndexOf.has(ctx.payload.id)) items2.push({
          id: "follow-workspace",
          label: t("wgroup.followWorkspace"),
          groupChoice: true,
          role: "menuitemradio",
          checked: followsWorkspace,
          leading: followsWorkspace ? icon("IconCheckOutline16", 14) : null
        });
        items2.push({ sep: true }, { id: "new-workspace-group", label: t("wgroup.new"), groupChoice: true, leading: icon("IconPlusOutline16", 14) });
        return items2;
      };
      let menuHeight = 240;
      if (ctx && ctx.kind === "view") menuHeight = 450;
      else if (ctx && ctx.kind === "session") menuHeight = 400;
      else if (ctx && ctx.kind === "workspace") menuHeight = 420;
      return E(
        "div",
        {
          className: cls("bw-root", typeof density === "string" && density !== "comfortable" && "bw-density-" + density),
          ref: ownMenuRoot
        },
        StyleNode(),
        E(
          "div",
          { className: "bw-header" },
          E("div", { className: "bw-header-title" }, t("title")),
          E("button", {
            type: "button",
            className: "bw-icon-btn",
            "aria-label": t("view.label"),
            title: t("view.label"),
            "aria-haspopup": "menu",
            "aria-expanded": ctx !== null && ctx.kind === "view",
            onClick: (e) => {
              e.preventDefault();
              setCtx({ kind: "view", payload: {}, x: e.clientX, y: e.clientY });
            }
          }, viewGlyph()),
          E("button", { type: "button", className: "bw-icon-btn", "aria-label": withHint(t("search.label"), "session.search"), title: withHint(t("search.label"), "session.search"), onClick: () => openSearch() }, icon("IconSearchOutline16")),
          E("button", { type: "button", className: "bw-icon-btn", "aria-label": withHint(t("add"), "workspace.add"), title: withHint(t("add"), "workspace.add"), onClick: () => {
            setFlowParent("");
            setFlowOpen(true);
          } }, icon("IconProjectAddOutline16"))
        ),
        statusBar,
        treeList(),
        E(BetterFlow, {
          open: flowOpen,
          busy: false,
          initialParent: flowParent,
          onPicked: flowOwner.onPicked,
          onCancel: flowOwner.onCancel,
          onError: flowOwner.onError,
          createWorkspace,
          renameWorkspace,
          pickDirectory,
          listDirectory,
          createDirectory,
          readOfficialFlow,
          useWorkspaces,
          actions,
          useStore,
          autoColor,
          t
        }),
        dialogElement,
        notice ? E("div", { className: "bw-notice", role: "status", "aria-live": "polite" }, notice) : null,
        ctx !== null ? E(
          "div",
          {
            className: "bw-ctx-overlay",
            onMouseDown: () => setCtx(null),
            onContextMenu: (e) => e.preventDefault(),
            onKeyDown: (event) => {
              if (event.key === "Escape") {
                setCtx(null);
                setCtxSubmenu(null);
              }
            }
          },
          E(
            "div",
            {
              className: "bw-ctx-menu",
              role: "menu",
              "aria-label": ctx.kind === "view" ? t("view.label") : void 0,
              style: { left: Math.max(8, Math.min(ctx.x, window.innerWidth - 250)), top: Math.max(8, Math.min(ctx.y, window.innerHeight - menuHeight)) },
              onMouseDown: (e) => e.stopPropagation(),
              onContextMenu: (e) => e.preventDefault()
            },
            ctxItems().map(renderCtxItem)
          ),
          (ctx.kind === "workspace" || ctx.kind === "session") && ctxSubmenu ? E("div", {
            className: "bw-ctx-menu bw-ctx-submenu",
            role: "menu",
            "aria-label": t("wgroup.menu"),
            style: { left: ctxSubmenu.x, top: Math.max(8, Math.min(ctxSubmenu.y, window.innerHeight - (sectionMenuItems().length * 28 + 12))) },
            onMouseDown: (event) => event.stopPropagation(),
            onContextMenu: (event) => event.preventDefault()
          }, sectionMenuItems().map(renderCtxItem)) : null
        ) : null,
        E(CustomizeDialog, {
          open: customize !== null,
          kind: customize ? customize.kind : void 0,
          initial: customize ? styleEntry(customize.entryKey) : void 0,
          onChange: (style) => {
            if (customize) actions.setStyling(customize.entryKey, style);
          },
          onReset: () => {
            if (customize) actions.setStyling(customize.entryKey, null);
          },
          onClose: () => setCustomize(null),
          t
        }),
        E(ui.Modal, {
          open: errorText !== null,
          onClose: () => setErrorText(null),
          closeLabel: t("close"),
          title: t("error.title"),
          footer: E("div", { className: "bw-modal-actions" }, E(BTN, { variant: "primary", onClick: () => setErrorText(null) }, t("close")))
        }, E("div", { className: "bw-modal-body" }, E("div", { className: "bw-error-text", role: "alert" }, errorText || "")), StyleNode())
      );
    }
    return { render };
  }

  // src/client/settings.ts
  function BetterWorkspaceSettings({ useStore, actions, t }) {
    const prefs = useStore ? useStore((s) => s.prefs) || {} : {};
    const compactChains = prefs.compactChains !== false;
    const statusPulse = prefs.statusPulse !== false;
    const { mode: viewMode, dir: timeDirection, sortOrder, archivedFilter } = viewStateOf(prefs);
    const density = densityOf(prefs);
    const sessionLimit = Number.isFinite(Number(prefs.sessionLimit)) ? Math.trunc(Number(prefs.sessionLimit)) : 5;
    const choices = (label, options, selected, onPick, disabled = false) => E(
      "div",
      { className: "bw-setting-row", style: { marginTop: 10 } },
      E("div", { className: "bw-setting-label" }, t(label)),
      E(
        "div",
        { className: "bw-seg", role: "radiogroup", "aria-label": t(label) },
        options.map(([value, key]) => E("button", {
          key: value,
          type: "button",
          role: "radio",
          disabled,
          "aria-checked": selected === value,
          className: cls("bw-seg-btn", selected === value && "bw-seg-btn-active"),
          onClick: () => onPick(value)
        }, t(key)))
      )
    );
    const widthRow = (key) => {
      const { min, max } = TAB_WIDTHS[key];
      const width = tabWidth(key, prefs[key]);
      return E(
        "label",
        { className: "bw-setting-row", style: { marginTop: 10, alignItems: "center" } },
        E("span", { className: "bw-setting-label" }, t("settings." + key) + " (" + min + "\u2013" + max + " px)"),
        E("input", {
          key: key + width,
          type: "number",
          min,
          max,
          step: 1,
          defaultValue: width,
          className: "bw-input bw-tab-width",
          style: { width: 80 },
          onKeyDown: (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              e.currentTarget.blur();
            }
          },
          onBlur: ({ currentTarget }) => {
            const next = currentTarget.value === "" ? width : tabWidth(key, Number(currentTarget.value));
            currentTarget.value = String(next);
            if (next !== width) actions.setPref(key, next);
          }
        })
      );
    };
    const switches = [
      // The click gesture: on (default) a sidebar click opens a new tab, off it
      // replaces the current one. Shift always means the other gesture.
      ["newTabOnClick", prefs.newTabOnClick !== false],
      ["enhancedSearch", prefs.enhancedSearch !== false],
      ["statusDots", prefs.statusDots !== false],
      ["compactChains", compactChains],
      ["statusPulse", statusPulse],
      // B10: the corner marks are decoration; a quiet sidebar can drop them.
      ["badges", prefs.badges !== false],
      // B10: newly created workspaces / folders get a stable palette colour.
      ["autoColor", prefs.autoColor === true]
    ];
    const switchRow = ([key, value], index) => [
      E(
        "div",
        { className: "bw-setting-row", key: "row-" + key, style: index === 0 ? void 0 : { marginTop: 10 } },
        E("div", { className: "bw-setting-label" }, t("settings." + key)),
        E("button", {
          type: "button",
          role: "switch",
          "aria-checked": value,
          "aria-label": t("settings." + key),
          className: cls("bw-switch", value && "bw-switch-on"),
          onClick: () => {
            actions.setPref(key, !value);
          }
        }, E("span", { className: "bw-switch-thumb" }))
      ),
      E("div", { className: "bw-hint", key: "hint-" + key }, t("settings." + key + ".hint"))
    ];
    return E(
      "div",
      { className: "bw-settings" },
      StyleNode(),
      ...switchRow(["showTabs", prefs.showTabs !== false], 0),
      widthRow("minTabWidth"),
      widthRow("maxTabWidth"),
      ...switches.flatMap((entry, i) => switchRow(entry, i + 1)),
      // B10: row density. Three tiers, applied as one class on the sidebar root.
      choices("settings.density", DENSITY_MODES.map((mode) => [mode, "settings.density." + mode]), density, (mode) => actions.setPref("density", mode)),
      E("div", { className: "bw-hint" }, t("settings.density.hint")),
      // B11: sessions per workspace before the "load more" footer (0 = all).
      choices("settings.sessionLimit", SESSION_LIMIT_CHOICES.map((limit) => [String(limit), limit === 0 ? "settings.sessionLimit.all" : "settings.sessionLimit." + limit]), String(sessionLimit), (limit) => {
        if (typeof actions.setSessionLimitPref === "function") actions.setSessionLimitPref(Number(limit));
        else actions.setPref("sessionLimit", Number(limit));
      }),
      E("div", { className: "bw-hint" }, t("settings.sessionLimit.hint")),
      choices("view.grouping", VIEW_MODES.map((mode) => [mode, "view." + mode]), viewMode, (mode) => actions.setViewMode(mode)),
      choices("view.sort", [["manual", "view.sort.manual"], ["latest", "view.sort.latest"]], viewMode === "time" ? "latest" : sortOrder, (order) => actions.setSortOrder(order), viewMode === "time"),
      viewMode === "time" ? choices("view.time.direction", [["latest", "view.time.latest"], ["oldest", "view.time.oldest"]], timeDirection, (dir) => actions.setTimeDirection(dir)) : null,
      viewMode === "time" ? E("div", { className: "bw-hint" }, t("view.time.hint")) : null,
      viewMode === "flat" ? E("div", { className: "bw-hint" }, t("view.flat.hint")) : null,
      choices("view.filter", ARCHIVED_FILTERS.map((filter) => [filter, "view.filter." + filter]), archivedFilter, (filter) => actions.setArchivedFilter(filter)),
      E("div", { className: "bw-hint" }, t("view.hint"))
    );
  }
  function BetterWorkspaceBundleConfig({ view, useStore, actions, t }) {
    if (view !== "page") return null;
    return E("div", { className: "bw-plugin-config" }, E(BetterWorkspaceSettings, { useStore, actions, t }));
  }

  // src/client/index.ts
  window.__ModuleLoader__.load({
    // The loader id is the package name: client-modules serves
    // /plugins/<package>/client.js and matches the boot graph row by it.
    id: "@lsdt45-dal/dsh-workspace-plus",
    factory: (hostRequire) => {
      installPlatform(hostRequire);
      const QuietBoundary = createQuietBoundary();
      let statusStoreWarned = false;
      const titleSourceCache = /* @__PURE__ */ new Map();
      const missingTitleIds = /* @__PURE__ */ new Map();
      const titleSourceInflight = /* @__PURE__ */ new Set();
      let titleSourceRouteUnavailable = false;
      let liveShortcutCatalog = null;
      let liveShortcutsService = null;
      let liveHostCtx = null;
      let liveSlotsService = null;
      let liveSessionsService = null;
      function BetterBrowser(props) {
        const {
          wide,
          expandSidebar,
          useSessions,
          useSessionStatus,
          useSessionPendingInteraction,
          useWorkspaces,
          useStore,
          actions,
          startSession,
          open,
          renameSession,
          forkSession,
          renameWorkspace,
          deleteWorkspace,
          archiveSession,
          unarchiveSession,
          createWorkspace,
          pickDirectory,
          listDirectory,
          createDirectory,
          readOfficialFlow,
          searchSessions,
          searchResultLimit,
          insertWorkspaceBefore,
          insertSessionBefore,
          deleteSession,
          checkSessionDelete: checkDelete,
          openDirectory,
          refreshSessions,
          refreshPage,
          pinSession,
          unpinSession,
          openSessionMenu,
          useShortcuts,
          renderSlot,
          t
        } = props;
        if (typeof useWorkspaces !== "function" || typeof useSessions !== "function") {
          console.error("[dsh-workspace-plus] standard snapshot hooks missing; browser renders nothing");
          return null;
        }
        const items = useWorkspaces((s) => s.items);
        const phase = useWorkspaces((s) => s.phase);
        const archivedSessionIds = useWorkspaces((s) => s.archivedSessionIds) || [];
        const list = useSessions((s) => s);
        const statuses = typeof useSessionStatus === "function" ? useSessionStatus((s) => s) : null;
        if (statuses === null && !statusStoreWarned) {
          statusStoreWarned = true;
          console.warn("[dsh-workspace-plus] host status store missing; session status dots fall back to the session list snapshot");
        }
        const pending = useSessionPendingInteraction ? useSessionPendingInteraction((s) => s) : null;
        const storeTabs = useStore ? useStore((s) => s.tabs) || [] : [];
        const storeFolders = folderPaths(useStore?.((s) => s.folders));
        const workspaceGroups = useStore ? useStore((s) => s.workspaceGroups) || [] : [];
        const workspaceGroupById = useStore ? useStore((s) => s.workspaceGroupById) || {} : {};
        const sessionSectionById = useStore ? useStore((s) => s.sessionSectionById) || {} : {};
        const workspaceGroupIds = new Set(workspaceGroups.map((group) => String(group.id)));
        const workspaceGroupOf = (id) => workspaceGroupIds.has(workspaceGroupById[id]) ? workspaceGroupById[id] : "";
        const sessionSectionOf = (id) => {
          if (!Object.prototype.hasOwnProperty.call(sessionSectionById, id)) return null;
          const groupId = sessionSectionById[id];
          if (groupId === "" || workspaceGroupIds.has(groupId)) return groupId;
          return null;
        };
        const expandedMap = useStore ? useStore((s) => s.expanded) || {} : {};
        const sessionsExpandedMap = useStore ? useStore((s) => s.sessionsExpanded) || {} : {};
        const sessionGroupsMap = useStore ? useStore((s) => s.sessionGroups) || {} : {};
        const prefsMap = useStore ? useStore((s) => s.prefs) || {} : {};
        const stylingMap = useStore ? useStore((s) => s.styling) || {} : {};
        const storedTitles = useStore ? useStore((s) => s.titles) || {} : {};
        const storedUserTitles = useStore ? useStore((s) => s.userTitles) || {} : {};
        const shortcutCatalog = typeof useShortcuts === "function" ? useShortcuts((s) => s) : liveShortcutCatalog && typeof liveShortcutCatalog.getSnapshot === "function" ? liveShortcutCatalog.getSnapshot() : null;
        const shortcutCatalogRef = React.useRef(null);
        shortcutCatalogRef.current = shortcutCatalog;
        const compactChains = prefsMap.compactChains !== false;
        const enhancedSearch = prefsMap.enhancedSearch !== false;
        const searchContent = prefsMap.searchContent !== false;
        const { mode: viewMode, dir: timeDirection, sortOrder, archivedFilter } = viewStateOf(prefsMap);
        const timeSorted = viewMode === "time";
        const automaticSort = timeSorted || sortOrder === "latest";
        const groupedView = viewMode === "projects" || viewMode === "workspaces";
        const hostPinnedIds = useWorkspaces ? useWorkspaces((s) => s.pinnedSessionIds) || [] : [];
        const legacyPinnedIds = useStore ? useStore((s) => s.pinned) || [] : [];
        const pinnedList2 = React.useMemo(() => {
          const merged = [];
          const seen = /* @__PURE__ */ new Set();
          for (const source of [hostPinnedIds, legacyPinnedIds]) {
            for (const raw of Array.isArray(source) ? source : []) {
              const id = String(raw);
              if (seen.has(id)) continue;
              seen.add(id);
              merged.push(id);
            }
          }
          return merged;
        }, [hostPinnedIds, legacyPinnedIds]);
        const statusPulse = prefsMap.statusPulse !== false;
        const statusDots = prefsMap.statusDots !== false;
        const newTabOnClick = prefsMap.newTabOnClick !== false;
        const pendingOverview = prefsMap.pendingOverview !== false;
        const pendingOpen = prefsMap.pendingOpen !== false;
        const pendingArchived = prefsMap.pendingArchived === true;
        const density = densityOf(prefsMap);
        const badges = prefsMap.badges !== false;
        const autoColor = prefsMap.autoColor === true;
        const workspaceArchivedMap = useStore ? useStore((s) => s.workspaceArchived) || {} : {};
        const resolveArchived = (workspaceId) => archivedFilterOf(archivedFilter, workspaceArchivedMap, workspaceId);
        const workspaceArchivedOf = (workspaceId) => {
          const value = workspaceArchivedMap[workspaceId];
          return ARCHIVED_FILTERS.includes(String(value)) ? value : null;
        };
        const pinnedWorkspaceIds = useStore ? useStore((s) => s.pinnedWorkspaces) || [] : [];
        const pinnedWorkspaceSet = new Set(pinnedWorkspaceIds.map(String));
        const sessionLimitPref = Number(prefsMap.sessionLimit);
        const sessionLimitDefault = Number.isFinite(sessionLimitPref) && sessionLimitPref >= 0 ? Math.trunc(sessionLimitPref) : 5;
        const sessionLimitsMap = useStore ? useStore((s) => s.sessionLimits) || {} : {};
        const sessionLimitOf = (workspaceId) => {
          if (sessionLimitDefault <= 0) return 0;
          const stored = Number(sessionLimitsMap[workspaceId]);
          if (Number.isFinite(stored) && stored > 0) return stored;
          return sessionLimitDefault;
        };
        const loadMoreSessions = (workspaceId, shown) => {
          if (!actions || typeof actions.setSessionLimit !== "function") return;
          const step = sessionLimitDefault > 0 ? sessionLimitDefault : 5;
          actions.setSessionLimit(String(workspaceId), Math.max(1, Math.trunc(shown)) + step);
        };
        const toggleWorkspacePin = (workspaceId) => {
          if (actions && typeof actions.toggleWorkspacePin === "function") actions.toggleWorkspacePin(String(workspaceId));
        };
        const archivedSet = new Set(archivedSessionIds || []);
        const runningOf = (id) => {
          const status = statuses && typeof statuses.get === "function" ? statuses.get(id) : void 0;
          if (status && status.running !== void 0) return status.running === true;
          const summary = list && list.byId ? list.byId[id] : void 0;
          return !!(summary && summary.running === true);
        };
        const subCounts = React.useMemo(
          () => subagentRunningCounts(list ? list.byId : {}, statuses ? runningOf : null),
          [list ? list.byId : null, statuses]
        );
        const pinnedSet = new Set(pinnedList2.map(String).filter((id) => !archivedSet.has(id)));
        const workspaceTitleOf = (workspaceId) => {
          const workspace = (items || []).find((w) => w.workspaceId === workspaceId);
          if (!workspace) return "";
          const segs = splitTitleSegs(workspace.title);
          return segs.length > 0 ? segs[segs.length - 1] : workspace.leaf || "";
        };
        const [stateFilter, setStateFilter] = React.useState(null);
        const [flowOpen, setFlowOpen] = React.useState(false);
        const [flowParent, setFlowParent] = React.useState("");
        const [dialog, setDialog] = React.useState(null);
        const [ctx, setCtx] = React.useState(null);
        const [ctxSubmenu, setCtxSubmenu] = React.useState(null);
        const [customize, setCustomize] = React.useState(null);
        const [errorText, setErrorText] = React.useState(null);
        const [drag, setDrag] = React.useState(null);
        const [deleteAvailable, setDeleteAvailable] = React.useState(typeof deleteSession === "function" && !checkDelete);
        const [deleting, setDeleting] = React.useState(false);
        const deletingRef = React.useRef(false);
        const [notice, setNotice] = React.useState(null);
        const ownMenuRoot = React.useRef(null);
        React.useEffect(() => {
          const ownContextMenu = (event) => {
            if (!event.target || typeof event.target.closest !== "function") return;
            const row = event.target.closest("[data-bw-context]");
            if (row && ownMenuRoot.current && ownMenuRoot.current.contains(row)) event.preventDefault();
          };
          window.addEventListener("contextmenu", ownContextMenu, true);
          return () => window.removeEventListener("contextmenu", ownContextMenu, true);
        }, []);
        React.useEffect(() => {
          if (!ctx || ctx.kind !== "session" || typeof checkDelete !== "function") return;
          let alive = true;
          Promise.resolve().then(checkDelete).then((available) => {
            if (alive) setDeleteAvailable(available === true);
          }).catch(() => {
            if (alive) setDeleteAvailable(false);
          });
          return () => {
            alive = false;
          };
        }, [ctx, checkDelete]);
        React.useEffect(() => {
          if (!notice) return;
          const timer = setTimeout(() => setNotice(null), 2500);
          return () => clearTimeout(timer);
        }, [notice]);
        const wsDragArmTimer = React.useRef(null);
        const renameByUser = (sessionId, title) => {
          const result = renameSession(sessionId, title);
          if (actions && typeof actions.rememberUserTitle === "function") actions.rememberUserTitle(String(sessionId), title);
          if (actions && typeof actions.rememberTitle === "function") actions.rememberTitle(String(sessionId), title);
          return result;
        };
        const pinMigratedRef = React.useRef(false);
        React.useEffect(() => {
          if (pinMigratedRef.current) return;
          if (typeof pinSession !== "function") {
            pinMigratedRef.current = true;
            return;
          }
          if (!list || !list.byId || phase === "pending") return;
          pinMigratedRef.current = true;
          const legacy = (Array.isArray(legacyPinnedIds) ? legacyPinnedIds : []).map(String);
          if (legacy.length === 0) return;
          const known = new Set((Array.isArray(hostPinnedIds) ? hostPinnedIds : []).map(String));
          void (async () => {
            for (const id of legacy) {
              if (known.has(id) || !list.byId[id]) {
                actions.togglePin(id);
                continue;
              }
              try {
                await pinSession(id);
                actions.togglePin(id);
              } catch {
              }
            }
          })();
        }, [list, phase, legacyPinnedIds, hostPinnedIds, pinSession, actions]);
        const now = Date.now();
        React.useEffect(() => {
          if (wsDragArmTimer.current !== null) {
            clearTimeout(wsDragArmTimer.current);
            wsDragArmTimer.current = null;
          }
          setDrag(null);
          return () => {
            if (wsDragArmTimer.current !== null) clearTimeout(wsDragArmTimer.current);
          };
        }, [viewMode, sortOrder, archivedFilter]);
        const fail = (text) => {
          setFlowOpen(false);
          setDialog(null);
          setNotice(null);
          setErrorText(String(text || "unknown error"));
        };
        const hostPinToggle = typeof pinSession === "function" && typeof unpinSession === "function" ? (id) => {
          const key = String(id);
          Promise.resolve(pinnedSet.has(key) ? unpinSession(key) : pinSession(key)).catch((error) => fail(messageOf(error)));
        } : void 0;
        const styleEntry = (key) => stylingMap[key] || null;
        const rowStyleOf = (key) => {
          const entry = styleEntry(key);
          if (!entry) return null;
          const stroke = entry.stroke === true;
          const color = entry.color || "";
          const glow = Number(entry.glow) || 0;
          const weight = Number(entry.weight) || 0;
          const shadow = entry.shadow === true;
          const shadows = [];
          if (glow > 0 && color !== "") shadows.push("0 0 " + glow + "px " + color);
          if (shadow) shadows.push("1px 1px 2px rgba(0,0,0,.85)");
          if (color === "" && !stroke && weight === 0 && shadows.length === 0) return null;
          return {
            color: color !== "" ? color : void 0,
            fontWeight: weight > 0 ? weight : void 0,
            textShadow: shadows.length > 0 ? shadows.join(",") : void 0,
            WebkitTextStroke: stroke ? "0.7px rgba(0,0,0,.85)" : void 0,
            paintOrder: stroke ? "stroke fill" : void 0
          };
        };
        const keyOf = (kind, payload) => {
          if (kind === "folder") return "folder:" + payload.path;
          if (kind === "workspace") return "workspace:" + payload.workspaceId;
          if (kind === "session") return "session:" + payload.id;
          if (kind === "sgroup") return "sgroup:" + payload.workspaceId + "|" + payload.path;
          return String(kind);
        };
        const titleRows = React.useMemo(() => {
          const out = [];
          const byId = list && list.byId || {};
          for (const id of Object.keys(byId)) {
            const summary = byId[id];
            if (!summary || summary.blank) continue;
            out.push({ id, title: summary.title, displayTitle: summary.displayTitle });
          }
          return out;
        }, [list]);
        const [titleTick, setTitleTick] = React.useState(0);
        React.useEffect(() => {
          if (titleSourceRouteUnavailable) return;
          const pending2 = pendingTitleSourceIds(titleSourceCache, titleRows).filter((id) => !titleSourceInflight.has(id));
          if (pending2.length === 0) return;
          const askedTitles = /* @__PURE__ */ new Map();
          for (const row of titleRows) if (row.id) askedTitles.set(row.id, titleTextOf(row));
          const chunks = [];
          for (let index = 0; index < pending2.length; index += 200) chunks.push(pending2.slice(index, index + 200));
          for (const id of pending2) titleSourceInflight.add(id);
          const settle = () => {
            for (const id of pending2) titleSourceInflight.delete(id);
          };
          let cancelled = false;
          void Promise.all(chunks.map((chunk) => requestTitleSources(chunk))).then((answers) => {
            settle();
            if (cancelled) return;
            if (answers.some((answer) => answer === null)) {
              titleSourceRouteUnavailable = true;
              return;
            }
            let changed = false;
            for (let index = 0; index < answers.length; index += 1) {
              const answer = answers[index];
              if (answer === null || answer === void 0) continue;
              if (mergeTitleSources(titleSourceCache, answer, chunks[index], (id) => askedTitles.get(id) || "")) changed = true;
            }
            if (changed) setTitleTick((tick) => tick + 1);
          }).catch(() => {
            settle();
          });
          return () => {
            cancelled = true;
          };
        }, [titleRows]);
        React.useEffect(() => {
          if (!actions || typeof actions.rememberTitle !== "function") return;
          for (const row of titleRows) {
            const title = titleTextOf(row);
            if (title === "" || storedTitles[row.id] === title) continue;
            actions.rememberTitle(row.id, title);
          }
          if (phase !== "ready" || !list || !Array.isArray(list.ids) || list.ids.length === 0) return;
          if (typeof actions.forgetTitles !== "function") return;
          const stale = staleTitleIds(storedTitles, titleRows);
          const live = new Set(titleRows.map((row) => row.id));
          for (const id of Array.from(missingTitleIds.keys())) if (live.has(id)) missingTitleIds.delete(id);
          const gone = [];
          for (const id of stale) {
            const seen = (missingTitleIds.get(id) || 0) + 1;
            if (seen >= 2) gone.push(id);
            else missingTitleIds.set(id, seen);
          }
          if (gone.length === 0) return;
          for (const id of gone) missingTitleIds.delete(id);
          actions.forgetTitles(gone);
        }, [titleRows, storedTitles, actions, phase, list]);
        const userTitleIds = userTitleIdsOf(storedUserTitles, titleRows);
        for (const row of titleRows) {
          if (userTitleIds.has(row.id)) continue;
          if (titleSourceCache.get(row.id)?.kind !== "auto") userTitleIds.add(row.id);
        }
        void titleTick;
        const openOwnSearch = React.useCallback(() => {
          if (typeof document !== "undefined") {
            try {
              const foreignClose = document.querySelector(".dsh-claude-search-close");
              if (foreignClose) foreignClose.click();
            } catch {
            }
          }
          searchHost.show();
        }, []);
        const openExternalSearch = React.useCallback(() => {
          if (typeof document !== "undefined") {
            try {
              const claudeBtn = document.querySelector(".dsh-claude-search-trigger-icon")?.closest("button");
              if (claudeBtn) {
                claudeBtn.click();
                return;
              }
            } catch {
            }
          }
          setNotice(t("settings.enhancedSearch.disabledNotice"));
        }, [t]);
        const openSearchAction = enhancedSearch ? openOwnSearch : openExternalSearch;
        React.useEffect(() => {
          if (!enhancedSearch) searchHost.hide();
        }, [enhancedSearch]);
        React.useEffect(() => installShortcutDispatch(() => liveShortcutCatalog && typeof liveShortcutCatalog.getSnapshot === "function" ? liveShortcutCatalog.getSnapshot() : shortcutCatalogRef.current, {
          ...enhancedSearch ? { search: openOwnSearch } : {},
          add: () => {
            setFlowParent("");
            setFlowOpen(true);
          },
          newSession: () => {
            if (typeof startSession === "function") startSession();
          }
        }, {
          // The host's own modal selector, so a dialog/menu blocks the command
          // exactly as it does for the shipped browser.
          modalSelector: ui && typeof ui.modalSelector === "string" ? ui.modalSelector : void 0,
          // Native gestures are replayed per accepted revision; a rebind must not
          // leave the old key live.
          readRevision: () => {
            const config = liveShortcutsService && liveShortcutsService.config;
            const snapshot = config && typeof config.getSnapshot === "function" ? config.getSnapshot() : void 0;
            return snapshot && typeof snapshot.revision === "string" ? snapshot.revision : void 0;
          }
        }), [startSession, enhancedSearch, openOwnSearch]);
        const shortcutHint = (id) => shortcutHintOf(shortcutCatalog, id);
        const {
          accounted,
          workspaceIndexOf,
          sessionRowOf,
          stateOfRow,
          stateCounts,
          pendingRows,
          rowsCounts,
          ungrouped,
          sectionedSessions,
          visibleItems,
          pinnedWorkspaceRows,
          workspaceRecency,
          recency,
          projectItems,
          tree,
          sessionsOf,
          nodePulseOf,
          wsPulseOf,
          wsAllPulseOf,
          nodeCountsOf,
          wsAllCountsOf,
          wsCountsOf,
          folderPulseOf,
          folderCountsOf,
          folderCountsShown,
          nodeCountsShown,
          folderExpanded,
          sessionsOpenOf,
          sessionGroupOpen
        } = createBrowserModel({
          items,
          list,
          archivedSet,
          archivedFilter,
          subCounts,
          pending,
          statuses,
          t,
          sessionSectionOf,
          drag,
          sortOrder,
          viewMode,
          storeFolders,
          compactChains,
          workspaceGroupOf,
          statusPulse,
          stateFilter,
          pendingArchived,
          expandedMap,
          sessionsExpandedMap,
          sessionGroupsMap,
          userTitleIds: titleSourceRouteUnavailable ? void 0 : userTitleIds,
          titleMemory: storedTitles,
          resolveArchived,
          hasArchivedOverride: (workspaceId) => Object.prototype.hasOwnProperty.call(workspaceArchivedMap, workspaceId),
          pinnedWorkspaces: pinnedWorkspaceIds
        });
        const searchLimit = Number(searchResultLimit) > 0 ? Number(searchResultLimit) : 20;
        const searchRows = React.useMemo(() => {
          const workspaceLabelOf = (id) => {
            const workspaceId = workspaceIndexOf.get(id);
            return workspaceId !== void 0 ? workspaceTitleOf(workspaceId) : "";
          };
          const workspaceFullOf = (id) => {
            const workspaceId = workspaceIndexOf.get(id);
            if (workspaceId === void 0) return "";
            const workspace = (items || []).find((w) => w.workspaceId === workspaceId);
            return workspace && typeof workspace.title === "string" ? workspace.title : "";
          };
          const currentId = currentSessionIdOf(list);
          return searchCandidates(list, workspaceLabelOf).filter((row) => {
            const archived = archivedSet.has(row.id);
            const filter = resolveArchived(workspaceIndexOf.get(row.id));
            if (filter === "only") return archived;
            if (filter === "show") return true;
            return !archived;
          }).map((row) => {
            const full = workspaceFullOf(row.id);
            const archived = archivedSet.has(row.id);
            const isCurrent = currentId !== null && row.id === currentId;
            const sRow = sessionRowOf(row.id);
            const status = !archived && sRow ? stateOfRow(sRow) : null;
            if (!archived && !isCurrent && !status && (full === "" || full === row.workspace)) return row;
            return {
              ...row,
              ...archived ? { archived: true } : {},
              ...isCurrent ? { isCurrent: true } : {},
              ...status ? { status } : {},
              ...full !== "" && full !== row.workspace ? { workspaceFull: full } : {}
            };
          });
        }, [list, items, archivedSessionIds, archivedFilter, workspaceArchivedMap, statuses, pending]);
        const setSearchContent = React.useMemo(() => (next) => {
          if (actions && typeof actions.setPref === "function") actions.setPref("searchContent", next);
        }, [actions]);
        const commands = React.useMemo(() => {
          const setPrefSafe = (key, value) => {
            if (actions && typeof actions.setPref === "function") actions.setPref(key, value);
          };
          const stateHint = (on) => on ? t("settings.on") : t("settings.off");
          const list2 = VIEW_MODES.map((mode) => ({
            id: "view-" + mode,
            label: t("view." + mode),
            hint: viewMode === mode ? t("settings.on") : void 0,
            keywords: "view group layout \u89C6\u56FE \u5206\u7EC4 \u5E03\u5C40 \u6392\u5217",
            run: () => {
              if (actions && typeof actions.setViewMode === "function") actions.setViewMode(mode);
            }
          }));
          list2.push(
            {
              id: "sort-manual",
              label: t("view.sort.manual"),
              hint: sortOrder === "manual" ? t("settings.on") : void 0,
              keywords: "sort order manual \u6392\u5E8F \u624B\u52A8",
              run: () => {
                if (actions && typeof actions.setSortOrder === "function") actions.setSortOrder("manual");
              }
            },
            {
              id: "sort-latest",
              label: t("view.sort.latest"),
              hint: sortOrder === "latest" ? t("settings.on") : void 0,
              keywords: "sort order latest recent \u6392\u5E8F \u6700\u8FD1 \u66F4\u65B0",
              run: () => {
                if (actions && typeof actions.setSortOrder === "function") actions.setSortOrder("latest");
              }
            }
          );
          if (viewMode === "time") {
            list2.push(
              { id: "time-latest", label: t("view.time.latest"), hint: timeDirection === "latest" ? t("settings.on") : void 0, keywords: "time \u65F6\u95F4 \u6700\u65B0", run: () => {
                if (actions && typeof actions.setTimeDirection === "function") actions.setTimeDirection("latest");
              } },
              { id: "time-oldest", label: t("view.time.oldest"), hint: timeDirection === "oldest" ? t("settings.on") : void 0, keywords: "time \u65F6\u95F4 \u6700\u65E7", run: () => {
                if (actions && typeof actions.setTimeDirection === "function") actions.setTimeDirection("oldest");
              } }
            );
          }
          for (const filter of ARCHIVED_FILTERS) {
            list2.push({
              id: "filter-" + filter,
              label: t("view.filter." + filter),
              hint: archivedFilter === filter ? t("settings.on") : void 0,
              keywords: "archive filter \u5F52\u6863 \u7B5B\u9009",
              run: () => {
                if (actions && typeof actions.setArchivedFilter === "function") actions.setArchivedFilter(filter);
              }
            });
          }
          list2.push(
            {
              id: "toggle-pending",
              label: t("view.pending"),
              hint: stateHint(pendingOverview),
              keywords: "pending needs you \u5F85\u5904\u7406 \u6982\u89C8",
              run: () => setPrefSafe("pendingOverview", !pendingOverview)
            }
          );
          for (const mode of ["comfortable", "compact", "dense"]) {
            list2.push({
              id: "density-" + mode,
              label: t("settings.density") + " \xB7 " + t("settings.density." + mode),
              hint: density === mode ? t("settings.on") : void 0,
              keywords: "density row height \u5BC6\u5EA6 \u884C\u9AD8 \u7D27\u51D1 \u5916\u89C2 appearance",
              run: () => setPrefSafe("density", mode)
            });
          }
          list2.push(
            { id: "toggle-enhanced-search", label: t("settings.enhancedSearch"), hint: stateHint(enhancedSearch), keywords: "search claude-style conflict \u641C\u7D22 \u9762\u677F \u51B2\u7A81 \u5173\u95ED", run: () => setPrefSafe("enhancedSearch", !enhancedSearch) },
            { id: "toggle-badges", label: t("settings.badges"), hint: stateHint(badges), keywords: "badge mark \u89D2\u6807 \u6807\u8BB0", run: () => setPrefSafe("badges", !badges) },
            { id: "toggle-autocolor", label: t("settings.autoColor"), hint: stateHint(autoColor), keywords: "color auto colour \u914D\u8272 \u989C\u8272 \u65B0\u589E", run: () => setPrefSafe("autoColor", !autoColor) },
            { id: "add-workspace", label: t("add"), keywords: "add workspace \u6DFB\u52A0 \u5DE5\u4F5C\u533A", run: () => {
              setFlowParent("");
              setFlowOpen(true);
            } },
            { id: "new-session", label: t("session.new"), keywords: "new chat session \u65B0\u5EFA \u4F1A\u8BDD", run: () => {
              if (typeof startSession === "function") startSession();
            } }
          );
          if (typeof refreshPage === "function") list2.push({ id: "refresh-page", label: t("menu.refresh"), keywords: "reload refresh \u5237\u65B0 \u91CD\u8F7D", run: () => refreshPage() });
          return list2;
        }, [actions, t, viewMode, sortOrder, timeDirection, archivedFilter, pendingOverview, density, enhancedSearch, badges, autoColor, startSession, refreshPage]);
        const pendingRevealRef = React.useRef(null);
        const [revealTick, setRevealTick] = React.useState(0);
        const revealSidebarSession = React.useCallback((sessionId) => {
          const sid = String(sessionId);
          const workspaceId = workspaceIndexOf.get(sid);
          if (workspaceId !== void 0 && actions) {
            const workspace = (items || []).find((w) => w.workspaceId === workspaceId);
            if (workspace && typeof workspace.title === "string" && typeof actions.setExpanded === "function") {
              const segs = splitTitleSegs(workspace.title);
              for (let i = 1; i < segs.length; i += 1) {
                actions.setExpanded(segs.slice(0, i).join("/"), true);
              }
            }
            if (typeof actions.setSessionsExpanded === "function") {
              actions.setSessionsExpanded(String(workspaceId), true);
            }
            if (workspace && sessionLimitDefault > 0 && typeof actions.setSessionLimit === "function") {
              const listInWs = sessionsOf(workspace);
              const idx = listInWs.findIndex((row) => String(row.id) === sid);
              const currentCap = sessionLimitOf(workspaceId);
              if (idx >= 0 && currentCap > 0 && idx >= currentCap) {
                actions.setSessionLimit(String(workspaceId), idx + 1);
              }
            }
          }
          pendingRevealRef.current = sid;
          setRevealTick((tick) => tick + 1);
        }, [workspaceIndexOf, items, actions, sessionLimitDefault, sessionsOf, sessionLimitOf]);
        React.useEffect(() => {
          const sid = pendingRevealRef.current;
          if (!sid || typeof document === "undefined") return void 0;
          let cancelled = false;
          const timer = setTimeout(() => {
            if (cancelled || pendingRevealRef.current !== sid) return;
            const rows = Array.from(document.querySelectorAll("[data-bw-session-id]"));
            const target = rows.find((el) => el.getAttribute("data-bw-session-id") === sid);
            if (target && typeof target.scrollIntoView === "function") {
              try {
                target.scrollIntoView({ block: "nearest", behavior: "smooth" });
              } catch {
              }
            }
            pendingRevealRef.current = null;
          }, 60);
          return () => {
            cancelled = true;
            clearTimeout(timer);
          };
        }, [revealTick]);
        const onSearchOpen = React.useCallback((sessionId) => {
          revealSidebarSession(sessionId);
          if (typeof open === "function") open(sessionId);
        }, [open, revealSidebarSession]);
        const pendingJumpRef = React.useRef(null);
        const [jumpTick, setJumpTick] = React.useState(0);
        const onJump = React.useCallback((sessionId, hit, query) => {
          pendingJumpRef.current = { sessionId: String(sessionId), needle: String(query || hit.snippet || ""), seq: Number(hit.seq) || 0 };
          setJumpTick((tick) => tick + 1);
          revealSidebarSession(sessionId);
          if (typeof open === "function") open(sessionId);
        }, [open, revealSidebarSession]);
        React.useEffect(() => {
          const target = pendingJumpRef.current;
          if (target === null) return void 0;
          if (currentSessionIdOf(list) !== target.sessionId) return void 0;
          let cancelled = false;
          const timer = setTimeout(() => {
            locateAndFlash(target.needle, { seq: target.seq }).then((found) => {
              if (cancelled) return;
              pendingJumpRef.current = null;
              if (!found) setNotice(t("search.jumpMissed"));
            }).catch(() => {
              if (!cancelled) pendingJumpRef.current = null;
            });
          }, 320);
          return () => {
            cancelled = true;
            clearTimeout(timer);
          };
        }, [list, t, jumpTick]);
        const onSearchArchivedNotice = React.useCallback(() => {
          setNotice(t("search.archivedNotOpenable"));
        }, [t]);
        const onSearchUnarchive = React.useMemo(() => typeof unarchiveSession === "function" ? (sessionId) => unarchiveSession(sessionId) : null, [unarchiveSession]);
        const [asyncPalette, setAsyncPalette] = React.useState([]);
        const slotStoreOf = (slotName, id) => {
          if (!liveSlotsService || typeof liveSlotsService.entries !== "function") return null;
          try {
            const entries = liveSlotsService.entries(slotName) || [];
            for (const entry of entries) {
              if (id !== void 0 && entry?.options?.id !== id) continue;
              if (entry && entry.store && typeof entry.store.create === "function") return entry.store.create();
            }
          } catch {
          }
          return null;
        };
        const openShortcutsOverlay = (queryText) => {
          const store = slotStoreOf("shell.overlay", "shortcuts");
          if (!store || !store.actions) return;
          if (typeof store.actions.open === "function") store.actions.open();
          if (queryText && typeof store.actions.search === "function") store.actions.search(queryText);
        };
        const shortcutKeysOf = (id) => {
          const rows = liveShortcutCatalog && typeof liveShortcutCatalog.getSnapshot === "function" ? liveShortcutCatalog.getSnapshot() : shortcutCatalogRef.current;
          if (!Array.isArray(rows)) return void 0;
          for (const row of rows) {
            if (row && row.id === id && Array.isArray(row.keys) && row.keys.length > 0) return row.keys;
          }
          return void 0;
        };
        const paletteOpenRef = React.useRef(false);
        React.useEffect(() => searchHost.subscribe(() => {
          const isOpen = searchHost.state().open;
          if (!isOpen) {
            paletteOpenRef.current = false;
            return;
          }
          if (paletteOpenRef.current || !liveHostCtx) return;
          paletteOpenRef.current = true;
          let cancelled = false;
          const next = [];
          const tasks = [];
          const remoteOf = (namespace) => {
            const keyed = liveHostCtx.get("remote:" + namespace);
            if (keyed) return keyed;
            const root = liveHostCtx.get("remote");
            if (root && root[namespace]) return root[namespace];
            return liveHostCtx.get("remote." + namespace);
          };
          try {
            const nav = liveHostCtx.get("pluginNavigation");
            const inv = remoteOf("pluginInventory");
            const pm = remoteOf("pluginManager") || liveHostCtx.get("pluginManager");
            if (nav && typeof nav.openBundle === "function" && pm && typeof pm.listBundles === "function") {
              const localeSvc = liveHostCtx.get("locale");
              const resolveText = (value) => {
                if (typeof value === "string") return value;
                if (localeSvc && typeof localeSvc.resolveText === "function") {
                  const resolved = localeSvc.resolveText(value);
                  if (typeof resolved === "string") return resolved;
                }
                return "";
              };
              const loadBundles = inv && typeof inv.list === "function" ? Promise.resolve(inv.list()).then((invRes) => {
                if (!invRes?.ok || invRes?.value?.managementAvailable !== true) return [];
                return Promise.resolve(pm.listBundles({})).then((res) => res?.ok && Array.isArray(res.value) ? res.value : []);
              }) : Promise.resolve(pm.listBundles({})).then((res) => res?.ok && Array.isArray(res.value) ? res.value : Array.isArray(res) ? res : []);
              tasks.push(loadBundles.then((bundles) => {
                if (cancelled || !Array.isArray(bundles)) return;
                const sorted = bundles.filter((b) => b && typeof b.name === "string" && b.error === void 0).slice().sort((a, b) => {
                  const sa = a.name.includes("/") ? a.name.slice(a.name.lastIndexOf("/") + 1) : a.name;
                  const sb = b.name.includes("/") ? b.name.slice(b.name.lastIndexOf("/") + 1) : b.name;
                  return sa.localeCompare(sb);
                });
                for (const b of sorted) {
                  const shortName = b.name.includes("/") ? b.name.slice(b.name.lastIndexOf("/") + 1) : b.name;
                  const title = b.meta && resolveText(b.meta.title) || shortName;
                  const detail = b.meta && resolveText(b.meta.description) || (typeof b.description === "string" ? b.description : "");
                  next.push({
                    id: "plugin:" + b.name,
                    category: "plugin",
                    title,
                    detail,
                    keywords: b.name,
                    run: () => {
                      nav.openBundle(b.name);
                    }
                  });
                }
              }).catch(() => {
              }));
            }
          } catch {
          }
          try {
            const curId = currentSessionIdOf(list);
            const remoteSkills = remoteOf("skills") || liveHostCtx.get("remoteSkills") || liveHostCtx.get("skills");
            if (curId && remoteSkills && typeof remoteSkills.list === "function") {
              tasks.push(Promise.resolve(remoteSkills.list({ sessionId: curId })).then((res) => {
                if (cancelled) return;
                const skills = Array.isArray(res?.value?.skills) ? res.value.skills : Array.isArray(res?.skills) ? res.skills : [];
                for (const skill of skills) {
                  if (!skill || typeof skill.name !== "string") continue;
                  next.push({
                    id: "skill:" + skill.name,
                    category: "skill",
                    title: "/" + skill.name,
                    detail: typeof skill.description === "string" ? skill.description : "",
                    keywords: skill.name,
                    run: () => {
                      try {
                        const binding = liveSessionsService && typeof liveSessionsService.binding === "function" ? liveSessionsService.binding(curId) : null;
                        const conv = binding && binding.ctx && typeof binding.ctx.get === "function" ? binding.ctx.get("conversation") : liveHostCtx.get("conversation");
                        const input = conv && conv.input && typeof conv.input.for === "function" && binding ? conv.input.for(binding.ctx) : null;
                        if (input && typeof input.setDraft === "function") {
                          const draft = input.state && typeof input.state.getSnapshot === "function" ? String(input.state.getSnapshot().draft || "") : "";
                          input.setDraft("/" + skill.name + " " + draft.replace(/^\s+/, ""));
                          if (typeof input.focus === "function") input.focus();
                        }
                      } catch {
                      }
                    }
                  });
                }
              }).catch(() => {
              }));
            }
          } catch {
          }
          if (tasks.length > 0) {
            Promise.all(tasks).then(() => {
              if (!cancelled) setAsyncPalette(next);
            });
          }
          return () => {
            cancelled = true;
          };
        }), [list]);
        const paletteItems = React.useMemo(() => {
          const out = [];
          for (const ws of items || []) {
            if (!ws || !ws.workspaceId) continue;
            const wsId = String(ws.workspaceId);
            out.push({
              id: "project:" + wsId,
              category: "project",
              title: String(ws.title || wsId),
              detail: typeof ws.path === "string" ? ws.path : "",
              keywords: typeof ws.path === "string" ? ws.path : "",
              run: () => {
                if (typeof startSession === "function") startSession(wsId);
              }
            });
          }
          for (const item of asyncPalette) out.push(item);
          const seenShortcuts = /* @__PURE__ */ new Set();
          const collectShortcuts = (rows) => {
            if (!Array.isArray(rows)) return;
            for (const row of rows) {
              if (!row || typeof row.id !== "string" || seenShortcuts.has(row.id)) continue;
              const label = typeof row.label === "string" ? row.label : "";
              if (label === "") continue;
              seenShortcuts.add(row.id);
              out.push({
                id: "shortcut:" + row.id,
                category: "shortcut",
                title: label,
                keys: Array.isArray(row.keys) ? row.keys : void 0,
                keywords: Array.isArray(row.aliases) ? row.aliases.join(" ") : row.id,
                run: () => openShortcutsOverlay(label)
              });
            }
          };
          if (liveShortcutsService) {
            collectShortcuts(liveShortcutsService.catalog && typeof liveShortcutsService.catalog.getSnapshot === "function" ? liveShortcutsService.catalog.getSnapshot() : null);
            collectShortcuts(liveShortcutsService.fixedCatalog && typeof liveShortcutsService.fixedCatalog.getSnapshot === "function" ? liveShortcutsService.fixedCatalog.getSnapshot() : null);
          }
          return out;
        }, [items, asyncPalette, startSession, shortcutCatalog]);
        const quickActions = React.useMemo(() => {
          const listOut = [];
          if (typeof startSession === "function") {
            listOut.push({
              id: "quick-new-session",
              label: t("session.new"),
              keys: shortcutKeysOf("session.new"),
              run: () => startSession()
            });
          }
          listOut.push({
            id: "quick-add-workspace",
            label: t("add"),
            keys: shortcutKeysOf("workspace.add"),
            run: () => {
              setFlowParent("");
              setFlowOpen(true);
            }
          });
          const layoutSvc = liveHostCtx && typeof liveHostCtx.get === "function" ? liveHostCtx.get("layout") : null;
          if (layoutSvc && typeof layoutSvc.selectPanel === "function") {
            listOut.push({
              id: "quick-plugins",
              label: t("search.action.plugins"),
              run: () => layoutSvc.selectPanel("plugins")
            });
          }
          if (slotStoreOf("sidebar.settings") !== null) {
            listOut.push({
              id: "quick-settings",
              label: t("search.action.settings"),
              keys: shortcutKeysOf("settings.open"),
              run: () => {
                slotStoreOf("sidebar.settings")?.actions?.open?.();
              }
            });
          }
          if (slotStoreOf("shell.overlay", "shortcuts") !== null) {
            listOut.push({
              id: "quick-shortcuts",
              label: t("search.action.shortcuts"),
              keys: shortcutKeysOf("shortcuts.open"),
              run: () => openShortcutsOverlay("")
            });
          }
          return listOut;
        }, [startSession, t, shortcutCatalog]);
        React.useEffect(() => {
          searchHost.publish({
            candidates: searchRows,
            limit: searchLimit,
            searchSessions: typeof searchSessions === "function" ? searchSessions : null,
            contentEnabled: searchContent,
            setContentEnabled: setSearchContent,
            openSession: onSearchOpen,
            commands,
            paletteItems,
            quickActions,
            onJump,
            onUnarchive: onSearchUnarchive,
            canUnarchive: onSearchUnarchive === null ? null : () => true,
            onArchivedNotice: onSearchArchivedNotice,
            t
          });
        }, [searchRows, searchLimit, searchSessions, searchContent, setSearchContent, onSearchOpen, commands, paletteItems, quickActions, onJump, onSearchUnarchive, onSearchArchivedNotice, t]);
        React.useEffect(() => {
          if (!tabsHost) return void 0;
          const host = tabsHost;
          host.openSessionMenu = (sessionId, event) => {
            const summary = list && list.byId ? list.byId[sessionId] : void 0;
            if (!summary) return;
            openCtx("session", summary, event);
          };
          return () => {
            host.openSessionMenu = null;
          };
        }, [list]);
        const openCtx = (kind, payload, e) => {
          if (e) e.preventDefault();
          if (kind === "session" && typeof openSessionMenu === "function" && payload) {
            const displayTitle = String(payload.leaf || payload.title || "");
            if (openSessionMenu(String(payload.id), displayTitle, { x: e.clientX, y: e.clientY })) {
              setCtxSubmenu(null);
              setCtx(null);
              return;
            }
          }
          setCtxSubmenu(null);
          setCtx({ kind, payload, x: e.clientX, y: e.clientY });
        };
        const {
          assignSessionSection,
          assignWorkspaceGroup,
          copySessionText,
          findTreeNode,
          submitFolderDelete,
          submitFolderNew,
          submitFolderRename,
          submitSessionDelete,
          submitSessionGroupRename,
          submitSessionRename,
          submitWorkspaceDelete,
          submitWorkspaceGroup,
          submitWorkspaceRename
        } = createActions({
          actions,
          deleteSession,
          deleteWorkspace,
          deletingRef,
          fail,
          items,
          list,
          pinnedList: pinnedList2,
          refreshSessions,
          renameByUser,
          renameWorkspace,
          sessionsOf,
          setDeleting,
          setDialog,
          setErrorText,
          setNotice,
          storeFolders,
          t,
          tree,
          workspaceGroupIds,
          workspaceGroupOf,
          workspaceGroups,
          workspaceIndexOf,
          autoColor
        });
        const {
          canDragWorkspace,
          canMoveWorkspaceGroup,
          canReorderSessions,
          canReorderWorkspaces,
          commitSessionDrop,
          commitSessionMoveInto,
          commitWorkspaceDrop,
          commitWorkspaceMoveInto,
          dragMatches,
          folderDropEvents,
          nextWorkspaceAfter,
          rowHalf,
          sessDropHalf,
          sessionDragEvents,
          sessionDraggable,
          sgroupDropEvents,
          sgroupDropInto,
          workspaceDragEvents,
          workspaceGroupDropEvents,
          wsDropHalf,
          wsDropInto
        } = createDnd({
          archivedSet,
          assignSessionSection,
          assignWorkspaceGroup,
          automaticSort,
          drag,
          fail,
          findTreeNode,
          groupedView,
          insertSessionBefore,
          insertWorkspaceBefore,
          items,
          pinnedSet,
          recency,
          renameByUser,
          renameWorkspace,
          sessionsOf,
          setDrag,
          tree,
          viewMode,
          visibleItems,
          workspaceGroupOf,
          workspaceGroups,
          wsDragArmTimer
        });
        const setPref = (key, value) => {
          if (actions && typeof actions.setPref === "function") actions.setPref(key, value);
        };
        const togglePending = (next) => setPref("pendingOpen", next);
        const hidePendingOverview = () => setPref("pendingOverview", false);
        const togglePendingOverview = () => setPref("pendingOverview", !pendingOverview);
        const togglePendingArchived = () => setPref("pendingArchived", !pendingArchived);
        const hidePendingArchived = () => setPref("pendingArchived", false);
        const {
          bodyRows,
          isEmpty,
          pinnedTray,
          rowKeys,
          renderCustomWorkspaceGroups,
          renderPinnedSection,
          renderPlainFolder,
          renderProjectsHeader,
          renderSectionedSession,
          renderSessionNode,
          renderSessionRow,
          renderSessionTree,
          renderTimeBuckets,
          renderWorkspaceEntry,
          restoreSession,
          sectionRowsOf
        } = createTreeView({
          actions,
          tabs: storeTabs,
          archivedFilter,
          canMoveWorkspaceGroup,
          drag,
          expandedMap,
          fail,
          folderDropEvents,
          folderCountsShown,
          folderExpanded,
          folderPulseOf,
          groupedView,
          items,
          list,
          newTabOnClick,
          nodeCountsShown,
          nodePulseOf,
          now,
          open,
          openCtx,
          pendingArchived,
          hidePendingArchived,
          pendingOpen,
          pendingOverview,
          pendingRows,
          phase,
          pinnedList: pinnedList2,
          pinnedSet,
          projectItems,
          recency,
          renderSlot,
          rowStyleOf,
          rowsCounts,
          sectionedSessions,
          sessDropHalf,
          sessionDragEvents,
          sessionDraggable,
          sessionGroupOpen,
          sessionRowOf,
          sessionSectionOf,
          sessionsOf,
          sessionsOpenOf,
          setErrorText,
          sgroupDropEvents,
          sgroupDropInto,
          sortOrder,
          startSession,
          statusPulse,
          statusDots,
          styleEntry,
          t,
          timeDirection,
          timeSorted,
          togglePending,
          hidePendingOverview,
          togglePin: hostPinToggle,
          tree,
          unarchiveSession,
          ungrouped,
          viewMode,
          visibleItems,
          workspaceDragEvents,
          workspaceGroupDropEvents,
          workspaceGroupOf,
          workspaceGroups,
          workspaceIndexOf,
          workspaceTitleOf,
          wsAllCountsOf,
          wsCountsOf,
          wsDropHalf,
          wsDropInto,
          wsPulseOf,
          pinnedWorkspaceRows,
          toggleWorkspacePin,
          sessionLimitOf,
          loadMoreSessions,
          badges,
          stateFilter,
          archivedOverrideOf: workspaceArchivedOf
        });
        const {
          ctxItems,
          handleCtxPick
        } = createMenu({
          actions,
          archiveSession,
          archivedFilter,
          assignSessionSection,
          assignWorkspaceGroup,
          automaticSort,
          copySessionText,
          ctx,
          deleteAvailable,
          deleting,
          fail,
          forkSession,
          items,
          keyOf,
          openDirectory,
          pendingArchived,
          pendingOverview,
          pinnedSet,
          refreshPage,
          renameSession,
          restoreSession,
          setCtx,
          setCtxSubmenu,
          setCustomize,
          setDialog,
          setDrag,
          setFlowOpen,
          setFlowParent,
          storeFolders,
          t,
          timeDirection,
          timeSorted,
          togglePendingArchived,
          togglePendingOverview,
          unarchiveSession,
          viewMode,
          workspaceArchivedOf,
          pinnedWorkspaceSet,
          toggleWorkspacePin,
          // Only the fallback panel (a host without the shared menu registry)
          // draws a pin entry; on the current host the shipped contribution owns
          // the pin. The tray itself reads the host pin either way.
          toggleSessionPin: typeof hostPinToggle === "function" ? (id, pinned) => {
            if (pinned) {
              if (typeof unpinSession === "function") Promise.resolve(unpinSession(id)).catch((error) => fail(messageOf(error)));
            } else {
              if (typeof pinSession === "function") Promise.resolve(pinSession(id)).catch((error) => fail(messageOf(error)));
            }
          } : void 0
        });
        const { render: renderLayout } = createLayout({
          actions,
          bodyRows,
          createWorkspace,
          ctx,
          ctxItems,
          ctxSubmenu,
          customize,
          deleting,
          deletingRef,
          dialog,
          errorText,
          expandSidebar,
          fail,
          flowOpen,
          flowParent,
          handleCtxPick,
          items,
          notice,
          ownMenuRoot,
          rowKeys,
          ready: phase === "ready",
          pickStateFilter: (state2) => setStateFilter(state2),
          stateCounts,
          stateFilter,
          pickDirectory,
          listDirectory,
          createDirectory,
          readOfficialFlow,
          renameWorkspace,
          openSearch: openSearchAction,
          sessionSectionOf,
          setCtx,
          setCtxSubmenu,
          setCustomize,
          setDialog,
          setErrorText,
          setFlowOpen,
          setFlowParent,
          styleEntry,
          submitFolderDelete,
          submitFolderNew,
          submitFolderRename,
          submitSessionDelete,
          submitSessionGroupRename,
          submitSessionRename,
          submitWorkspaceDelete,
          submitWorkspaceGroup,
          submitWorkspaceRename,
          shortcutHint,
          t,
          useStore,
          useWorkspaces,
          viewMode,
          wide: wide === true,
          workspaceGroupOf,
          workspaceGroups,
          workspaceIndexOf,
          density,
          badges,
          autoColor
        });
        React.useEffect(() => {
          sessionMenuBridge.publish({
            rowOf: (id) => sessionRowOf(id),
            hasWorkspace: (id) => workspaceIndexOf.has(id),
            groups: (workspaceGroups || []).map((group) => ({ id: String(group.id), name: String(group.name) })),
            sectionOf: (id) => sessionSectionOf(id),
            assignSection: (id, groupId) => {
              assignSessionSection(id, groupId);
            },
            deleteAvailable,
            deleting,
            checkDelete: typeof checkDelete === "function" ? () => Promise.resolve(checkDelete()) : null,
            copyText: (text, doneKey) => {
              void copySessionText(text, doneKey);
            },
            openDirectory: typeof openDirectory === "function" ? (path) => openDirectory(path) : null,
            openSession: typeof open === "function" ? (sessionId) => open(sessionId) : null,
            openDialog: (dialog2) => {
              setDialog(dialog2);
            },
            openCustomize: (target) => {
              setCustomize(target);
            },
            fail: (reason) => {
              fail(messageOf(reason));
            },
            refreshPage: typeof refreshPage === "function" ? () => refreshPage() : null,
            t
          });
        });
        return renderLayout();
      }
      function apply(ctx) {
        const slots = ctx.get("slots");
        if (slots === void 0 || typeof slots.register !== "function") {
          console.error("[dsh-workspace-plus] slots service unavailable; plugin idle");
          return;
        }
        const sessions = ctx.get("sessions");
        const workspaces = ctx.get("workspaces");
        const uiWorkspace = ctx.get("uiWorkspace");
        if (!sessions || !workspaces || !uiWorkspace) {
          console.error("[dsh-workspace-plus] required services missing", {
            sessions: !!sessions,
            workspaces: !!workspaces,
            uiWorkspace: !!uiWorkspace
          });
          return;
        }
        if (typeof ctx.inject === "function") {
          try {
            ctx.inject(["contextMenus"], (scoped) => {
              registerSessionMenu(scoped, slots);
            });
          } catch (error) {
            console.warn("[dsh-workspace-plus] shared context menu unavailable; session rows keep the plugin panel", error);
          }
        }
        ctx.effect(() => installWorkspaceSwitchHook(uiWorkspace), "better-workspace: workspace switch");
        if (ctx.locale && typeof ctx.locale.register === "function") {
          ctx.effect(() => {
            try {
              return ctx.locale.register(NS, { zh, en });
            } catch (localeError) {
              console.warn("[dsh-workspace-plus] dictionary registration failed", localeError);
              return () => {
              };
            }
          }, "better-workspace: dictionaries");
        }
        const SESSION_SEARCH_ROUTE = "/dsh-workspace-plus/search";
        const SEARCH_POLL_MS = 700;
        const SEARCH_BUILD_WAIT_MS = 10 * 6e4;
        const abortableDelay = (ms, signal) => new Promise((resolve, reject) => {
          if (signal && signal.aborted) {
            reject(signal.reason);
            return;
          }
          const onAbort = () => {
            clearTimeout(timer);
            reject(signal.reason);
          };
          const timer = setTimeout(() => {
            if (signal && typeof signal.removeEventListener === "function") signal.removeEventListener("abort", onAbort);
            resolve();
          }, ms);
          if (signal && typeof signal.addEventListener === "function") signal.addEventListener("abort", onAbort, { once: true });
        });
        const upstreamSearch = typeof sessions.search === "function" ? async (query, signal) => {
          const result = await sessions.search(query, signal);
          if (!result || !result.ok) throw searchFailure(result);
          return result.value;
        } : null;
        const routeUnavailable = () => {
          const failure = new Error("content search route unavailable");
          failure.routeUnavailable = true;
          return failure;
        };
        const searchContentViaRoute = async (query, signal) => {
          const deadline = Date.now() + SEARCH_BUILD_WAIT_MS;
          for (; ; ) {
            if (signal && signal.aborted) throw signal.reason ?? new Error("aborted");
            let response;
            try {
              response = await fetch(SESSION_SEARCH_ROUTE, {
                method: "POST",
                headers: { "content-type": "application/json" },
                // A page is message rows, and one session can hold up to three of
                // them, so ask for enough rows to fill the panel's session groups.
                body: JSON.stringify({ query, limit: Math.min(50, Math.max(20, (Number(sessions.searchResultLimit) > 0 ? Number(sessions.searchResultLimit) : 20) * 3)) }),
                signal
              });
            } catch (error) {
              if (signal && signal.aborted) throw error;
              throw routeUnavailable();
            }
            if (response.status === 404 || response.status === 405) throw routeUnavailable();
            let body = null;
            try {
              body = await response.json();
            } catch {
              body = null;
            }
            if (body === null) throw routeUnavailable();
            if (!response.ok) throw new Error(body.error || "content search failed (HTTP " + response.status + ")");
            if (body.status === "building") {
              if (Date.now() > deadline) throw new Error("content index build timed out");
              await abortableDelay(SEARCH_POLL_MS, signal);
              continue;
            }
            if (body.status === "ready") return { items: Array.isArray(body.items) ? body.items : [], hasMore: body.hasMore === true };
            throw new Error(body.error || "content index failed");
          }
        };
        const searchSessions = async (query, signal) => {
          try {
            return await searchContentViaRoute(query, signal);
          } catch (error) {
            if (signal && signal.aborted) throw error;
            if (upstreamSearch !== null) {
              try {
                return await upstreamSearch(query, signal);
              } catch (upstreamError) {
                if (error?.routeUnavailable === true) throw upstreamError;
                throw error;
              }
            }
            throw error;
          }
        };
        const renameSession = async (sessionId, title) => {
          const binding = sessions.binding(sessionId);
          const session = binding && binding.session;
          if (!session) throw new Error('unknown session "' + sessionId + '"');
          const result = await session.rename(title);
          if (!result || !result.ok) throw new Error(result && result.error ? result.error.message : "session rename failed");
        };
        const openSessionCompat = (sessionId) => {
          if (uiWorkspace && typeof uiWorkspace.openSession === "function") return uiWorkspace.openSession(sessionId);
          if (typeof sessions.open === "function") return sessions.open(sessionId);
        };
        const forkSession = (sessionId) => {
          return sessions.fork({ sessionId, increaseTitle: true }).then((childId) => openSessionCompat(childId));
        };
        const shortcutCatalog = (() => {
          const shortcuts = ctx.get("shortcuts");
          return shortcuts && shortcuts.catalog ? shortcuts.catalog : void 0;
        })();
        liveShortcutCatalog = shortcutCatalog === void 0 ? null : shortcutCatalog;
        liveShortcutsService = ctx.get("shortcuts") || null;
        liveHostCtx = ctx;
        liveSlotsService = slots;
        liveSessionsService = sessions;
        const readOfficialFlow = createOfficialFlowReader((hole) => slots.entries(hole));
        const browserInjected = () => ({
          startSession: (workspaceId) => {
            uiWorkspace.startSession(workspaceId);
          },
          open: (sessionId) => {
            openSessionCompat(sessionId);
          },
          // Pins are the shipped feature; the plugin's own list is migrated in.
          pinSession: typeof uiWorkspace.pinSession === "function" ? (sessionId) => uiWorkspace.pinSession(sessionId) : void 0,
          unpinSession: typeof uiWorkspace.unpinSession === "function" ? (sessionId) => uiWorkspace.unpinSession(sessionId) : void 0,
          // Session row menus open the shared popup (shipped actions + every
          // plugin's contributions + legacy menu items). False on a host without
          // the registry: the row keeps the plugin's own panel.
          openSessionMenu: (sessionId, displayTitle, point) => {
            const menus = ctx.get("contextMenus");
            if (!menus || typeof menus.open !== "function") return false;
            try {
              menus.open({ kind: "session", value: { sessionId, displayTitle } }, point);
              return true;
            } catch (error) {
              console.warn("[dsh-workspace-plus] shared session menu unavailable", error);
              return false;
            }
          },
          searchSessions,
          searchResultLimit: sessions.searchResultLimit !== void 0 ? sessions.searchResultLimit : 20,
          renameSession,
          forkSession,
          deleteSession: deleteSessionRecord,
          checkSessionDelete,
          openDirectory: openSessionDirectory,
          refreshSessions: typeof sessions.refresh === "function" ? () => sessions.refresh() : void 0,
          refreshPage: () => window.location.reload(),
          renameWorkspace: (workspaceId, title) => workspaces.rename(workspaceId, title),
          deleteWorkspace: (workspaceId) => workspaces.delete(workspaceId),
          insertWorkspaceBefore: typeof workspaces.insertBefore === "function" ? (workspaceId, beforeWorkspaceId) => workspaces.insertBefore(workspaceId, beforeWorkspaceId) : void 0,
          // Official contract exposes session reorder through the WORKSPACES
          // service (see dsh ui-workspace client index.ts); feature-probed so
          // older hosts degrade to "group-move only" instead of a TypeError.
          insertSessionBefore: typeof workspaces.insertSessionBefore === "function" ? (workspaceId, sessionId, beforeSessionId) => workspaces.insertSessionBefore(workspaceId, sessionId, beforeSessionId) : void 0,
          archiveSession: (sessionId) => uiWorkspace.archiveSession(sessionId),
          unarchiveSession: typeof uiWorkspace.unarchiveSession === "function" ? (sessionId) => uiWorkspace.unarchiveSession(sessionId) : void 0,
          createWorkspace: (input) => workspaces.create(input),
          pickDirectory: () => uiWorkspace.pickDirectory(),
          // Browse primitives are optional on older Hosts; only wrap them when
          // the service actually exposes them, so a missing method is never
          // mistaken for a working fallback.
          listDirectory: typeof uiWorkspace.listDirectory === "function" ? (path, signal) => uiWorkspace.listDirectory(path, signal) : void 0,
          createDirectory: typeof uiWorkspace.createDirectory === "function" ? (path, name) => uiWorkspace.createDirectory(path, name) : void 0,
          readOfficialFlow,
          hooks: {
            ...shortcutCatalog === void 0 ? {} : { shortcuts: shortcutCatalog }
          }
        });
        const guarded = (slotKey, options, component) => () => {
          try {
            return slots.register(options, (props) => E(QuietBoundary, null, E(component, props)));
          } catch (registerError) {
            console.warn("[dsh-workspace-plus] register skipped for " + slotKey, registerError);
            return void 0;
          }
        };
        const viewStore = createViewStore();
        slots.inject("plugins.bundle.config", guarded(
          "plugins.bundle.config",
          {
            name: "plugins.bundle.config",
            key: "@lsdt45-dal/dsh-workspace-plus",
            locale: NS,
            store: viewStore
          },
          BetterWorkspaceBundleConfig
        ));
        slots.inject("conversation.header.leading", guarded(
          "conversation.header.leading",
          {
            name: "conversation.header.leading",
            locale: NS,
            // The strip reads the shared view store: the plugin settings page can
            // hide tabs / fall back to native dots, and both must be live here.
            store: viewStore,
            inject: () => ({
              open: (sessionId) => {
                openSessionCompat(sessionId);
              },
              // The same entry point the workspace + and Ctrl+N use. No workspace id
              // is passed: the shell targets the current workspace, else the most
              // recent one, so the button never has to guess.
              newSession: () => {
                uiWorkspace.startSession();
              }
            })
          },
          TabsStrip
        ));
        slots.inject("shell.overlay", guarded(
          "shell.overlay",
          { name: "shell.overlay", id: "@lsdt45-dal/dsh-workspace-plus.search" },
          SearchOverlaySeat
        ));
        const seatChildren = {
          "sidebar.workspaces.directoryFlow": { kind: "single", scope: "root" },
          "sidebar.workspaces.session.row.action": { kind: "list", scope: "root" },
          "sidebar.session.row.leading": { kind: "list", scope: "root", inline: true },
          "sidebar.session.row.trailing": { kind: "list", scope: "root", inline: true },
          "sidebar.session.row.hover": { kind: "list", scope: "root" }
        };
        const registerSidebar = (children) => {
          try {
            return slots.register({
              name: "sidebar.workspaces",
              priority: -1,
              ...children === void 0 ? {} : { children },
              store: viewStore,
              inject: browserInjected,
              locale: NS
            }, (props) => E(QuietBoundary, null, E(BetterBrowser, props)));
          } catch (error) {
            return void 0;
          }
        };
        slots.inject("sidebar.workspaces", () => {
          const withSeats = registerSidebar(seatChildren);
          if (withSeats !== void 0) return withSeats;
          const plain = registerSidebar(void 0);
          if (plain === void 0) console.warn("[dsh-workspace-plus] sidebar.workspaces registration failed");
          return plain;
        });
      }
      return {
        // Stable plugin identity, independent of the distributable package
        // name: the bundle id above is what the loader matches, this is what
        // diagnostics and the cordis fiber report.
        name: "dsh-workspace-plus",
        inject: ["slots", "sessions", "workspaces", "locale", "uiWorkspace"],
        apply
      };
    }
  });
})();
