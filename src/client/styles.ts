/** The plugin stylesheet, injected once by the StyleNode element. Class names are part of the DOM contract. */

export const CSS_TEXT = [
  '.bw-root{height:100%;display:flex;flex-direction:column;min-height:0;position:relative;color:var(--dsw-alias-label-primary,#e6e6e6);container-type:inline-size}',
  '.bw-header{display:flex;align-items:center;gap:2px;padding:10px 10px 4px;flex:none}',
  '.bw-header-title{flex:1;font-size:12px;font-weight:600;letter-spacing:.02em;color:var(--dsw-alias-label-secondary,#b8b8b8);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
  '.bw-icon-btn{flex:none;width:24px;height:24px;border:none;background:transparent;border-radius:6px;display:grid;place-items:center;color:var(--dsw-alias-label-secondary,#b8b8b8);cursor:pointer;padding:0}',
  '.bw-icon-btn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.15));color:var(--dsw-alias-label-primary,#e6e6e6)}',
  '.bw-input{width:100%;box-sizing:border-box;height:26px;background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.1));border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:6px;color:inherit;padding:0 8px;font-size:12px;outline:none;font-family:inherit}',
  '.bw-input:focus{border-color:var(--dsw-alias-brand-primary,#5b8def)}',
  '.bw-input::placeholder{color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  // Status chips: a fixed row under the header, one chip per state that holds a
  // session. Chips only narrow the tree; they never reorder it.
  '.bw-filter-bar{flex:none;display:flex;flex-wrap:wrap;gap:4px;padding:2px 10px 4px}',
  '.bw-filter-chip{display:inline-flex;align-items:center;gap:4px;height:20px;padding:0 7px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:999px;background:transparent;color:var(--dsw-alias-label-tertiary,#9a9a9a);font:inherit;font-size:11px;line-height:18px;cursor:pointer;white-space:nowrap}',
  '.bw-filter-chip:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.14));color:var(--dsw-alias-label-primary,#e6e6e6)}',
  '.bw-filter-chip-on{background:var(--dsw-specific-sidebar-nav-item-active,rgba(91,141,239,.16));border-color:var(--dsw-alias-brand-primary,#5b8def);color:var(--dsw-alias-label-primary,#e6e6e6)}',
  '.bw-filter-dot{flex:none;width:6px;height:6px;border-radius:50%}',
  '.bw-filter-mark{flex:none;font-size:9.5px;line-height:14px;padding:0 4px;border-radius:4px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.3));color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  '.bw-filter-count{font-variant-numeric:tabular-nums;opacity:.8}',
  '.bw-tree{flex:1;overflow-y:auto;overflow-x:hidden;padding:2px 6px 12px;min-height:0}',
  '.bw-row{display:flex;align-items:center;gap:6px;min-height:28px;padding:0 6px;border-radius:6px;cursor:pointer;user-select:none;font-size:13px;color:var(--dsw-alias-label-primary,#e6e6e6);position:relative}',
  // Drop marker, copied from the shipped session rows: a 12px striped chevron
  // on the insertion edge plus a 2px rule in the business-primary colour. The
  // previous 2px line read as a row border; this reads as "the row lands here".
  '.bw-drop-before::before,.bw-drop-after::after{content:"";position:absolute;z-index:1;left:0;right:4px;height:12px;background:linear-gradient(55deg,transparent calc(50% - 1px),var(--dsw-alias-state-business-primary,var(--dsw-alias-brand-primary,#5b8def)) calc(50% - 1px) calc(50% + 1px),transparent calc(50% + 1px)) 0 0/5px 7px no-repeat,linear-gradient(125deg,transparent calc(50% - 1px),var(--dsw-alias-state-business-primary,var(--dsw-alias-brand-primary,#5b8def)) calc(50% - 1px) calc(50% + 1px),transparent calc(50% + 1px)) 0 5px/5px 7px no-repeat,linear-gradient(var(--dsw-alias-state-business-primary,var(--dsw-alias-brand-primary,#5b8def)) 0 0) 4px 5px/calc(100% - 4px) 2px no-repeat;pointer-events:none}',
  '.bw-drop-before::before{top:-7px}',
  '.bw-drop-after::after{bottom:-7px}',
  '.bw-drop-into{outline:1.5px dashed var(--dsw-alias-brand-primary,#5b8def);outline-offset:-1.5px}',
  '.bw-row:hover{background:var(--dsw-specific-sidebar-nav-item-hover,var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.12)))}',
  '.bw-row:hover{background:color-mix(in srgb,var(--dsw-specific-sidebar-nav-item-hover,rgba(127,127,127,.14)) 50%,transparent)}',
  '.bw-row-current{background:var(--dsw-specific-sidebar-nav-item-active,rgba(91,141,239,.15))}',
  '.bw-row-current{background:color-mix(in srgb,var(--dsw-specific-sidebar-nav-item-active,rgba(91,141,239,.16)) 40%,transparent)}',
  '.bw-row-icon{flex:none;display:grid;place-items:center;color:var(--dsw-alias-label-tertiary,#9a9a9a)}',
  '.bw-chevron{flex:none;display:grid;place-items:center;color:var(--dsw-alias-label-tertiary,#9a9a9a);transition:transform .15s ease}',
  '.bw-chevron-open{transform:rotate(90deg)}',
  '.bw-row-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
  '.bw-row-count{flex:none;font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  // Collapsed-container state totals ("2 等待 · 1 完成"): the readable form of
  // the breathing glow. Segments keep the dot colours; the separator is CSS so
  // the DOM stays one span per state.
  '.bw-count-pill{flex:0 1 auto;min-width:0;display:inline-flex;align-items:center;font-size:10.5px;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden}',
  '.bw-count-pill .bw-count-seg{overflow:hidden;text-overflow:ellipsis}',
  '.bw-count-pill .bw-count-seg + .bw-count-seg::before{content:" · ";color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  '.bw-row-time{flex:none;font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  '.bw-schedule-badge{flex:none;display:inline-flex;align-items:center;color:var(--dsw-alias-label-tertiary,#9a9a9a);margin:0 6px}',
  '.bw-row-actions{flex:none;display:none;align-items:center;gap:2px}',
  '.bw-row:hover .bw-row-actions{display:flex}',
  // Official child seats (DSH 0.2.2): the wrappers only, occupants style themselves.
  '.bw-row-slot{display:inline-flex;align-items:center;gap:2px}',
  '.bw-row-trailing{flex:none;display:inline-flex;align-items:center;gap:2px;margin-left:4px}',
  '.bw-row:hover .bw-row-trailing{display:none}',
  '.bw-row:hover .bw-row-time,.bw-row:hover .bw-row-count,.bw-row:hover .bw-count-pill,.bw-row:hover .bw-schedule-badge{display:none}',
  // Session-row hover bubble (ui/tooltip.js). Metrics and tokens mirror the
  // host primitives bubble; placement is the bubble's own top-left corner, set
  // beside the row like the Codex hover card — no translate to undo it.
  '.bw-tip{display:inline-flex;align-items:center;gap:8px;position:fixed;z-index:100;width:max-content;max-width:50vw;padding:3px 7px;border-radius:var(--dsw-radius-sm,6px);background:var(--dsw-alias-tooltip-bg,rgba(24,24,28,.95));color:var(--dsw-static-neutral-bluish-00,#fff);font-size:13px;line-height:20px;white-space:pre-line;overflow-wrap:break-word;pointer-events:none;animation:bw-tip-in 150ms var(--ds-ease-in-out,ease)}',
  // Rich hover card (rows.ts SessionHoverCard): the shipped hover card's
  // metrics and tokens — fixed 244px column, 12/16 padding, lv3 shadow, 8px
  // row gap — plus the plugin's own branch/tag lines. Placement stays the
  // plugin's (beside the row), only the surface adopts the shipped look.
  '.bw-tip.bw-tip-card{display:flex;flex-direction:column;align-items:stretch;gap:8px;box-sizing:border-box;width:244px;max-width:244px;padding:12px 16px;border-radius:var(--dsw-radius-lg,8px);background:var(--dsw-alias-hovercard-bg,rgba(36,36,40,.98));color:var(--dsw-alias-hovercard-label-primary,#eee);box-shadow:var(--dsw-shadow-lv3,0 12px 32px rgba(0,0,0,.45));font-size:12px;line-height:16px;white-space:normal;pointer-events:none}',
  '.bw-tip-card .bw-tip-title{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:14px;line-height:20px;color:var(--dsw-alias-hovercard-label-primary,#f0f0f0);overflow-wrap:anywhere}',
  '.bw-tip-card .bw-tip-title-text{min-width:0}',
  '.bw-tip-card .bw-tip-tag{flex:none;margin-left:auto;max-width:96px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;line-height:14px;padding:1px 5px;border-radius:4px;background:rgba(127,127,127,.22);color:var(--dsw-alias-hovercard-label-secondary,#b4b4b4)}',
  '.bw-tip-card .bw-tip-path{font-size:12px;line-height:16px;color:var(--dsw-alias-hovercard-label-secondary,#a8a8a8);word-break:break-all}',
  '.bw-tip-card .bw-tip-time{font-size:12px;line-height:16px;color:var(--dsw-alias-hovercard-label-secondary,#a8a8a8)}',
  '.bw-tip-card .bw-tip-time-sep,.bw-tip-card .bw-tip-abs{opacity:.75}',
  '.bw-tip-card .bw-tip-branch{display:flex;align-items:center;gap:6px;font-size:12px;line-height:16px;color:var(--dsw-alias-hovercard-label-tertiary,#8f8f8f)}',
  '.bw-tip-card .bw-tip-branch svg{flex:none;opacity:.9}',
  '.bw-tip-card .bw-tip-branch-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
  '.bw-tip-card .bw-tip-status{display:flex;align-items:center;gap:8px;font-size:12px;line-height:20px;color:var(--dsw-alias-hovercard-label-tertiary,#8f8f8f)}',
  '.bw-tip-card .bw-tip-dot{flex:none;width:6px;height:6px;border-radius:50%}',
  '.bw-tip-card .bw-tip-archived{color:var(--dsw-alias-hovercard-label-secondary,#a8a8a8)}',
  '.bw-tip-card .bw-tip-archived svg{flex:none;margin:0 -3px}',
  '@keyframes bw-tip-in{from{opacity:0}}',
  '@media (prefers-reduced-motion:reduce){.bw-tip{animation:none}}',
  // Floating search overlay (ui/search-overlay.ts): one dark card centred in
  // the viewport, matching the shell's menu surfaces.
  '.bw-search-overlay{position:fixed;inset:0;z-index:130;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box}',
  // Solid surface, matching the shell's own modal panels: no backdrop blur on a
  // full-width floating card, whose per-hover recomposition was the other half
  // of the pointer-tracking jank (row tints repaint the whole filtered layer).
  '.bw-search-panel{position:relative;width:min(640px,100%);max-height:min(70vh,600px);display:flex;flex-direction:column;background:var(--dsw-specific-menu,var(--dsw-alias-bg-overlay,rgba(28,28,32,.94)));border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.3));border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,.45);overflow:hidden}',
  '.bw-search-field{flex:none;display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.2));color:var(--dsw-alias-label-tertiary,#9a9a9a)}',
  '.bw-search-input{flex:1;min-width:0;height:22px;background:transparent;border:none;outline:none;color:var(--dsw-alias-label-primary,#e6e6e6);font-size:13px;font-family:inherit}',
  '.bw-search-input::placeholder{color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  // Content switch: one compact pill in the field row. The track/thumb are the
  // only animated parts; result rows keep transition:none (hover stays instant).
  '.bw-search-scope{flex:none;display:inline-flex;align-items:center;gap:6px;height:22px;padding:0 6px 0 8px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.28));border-radius:11px;background:transparent;color:var(--dsw-alias-label-tertiary,#9a9a9a);font-family:inherit;font-size:11px;line-height:1;cursor:pointer}',
  '.bw-search-scope:hover{border-color:var(--dsw-alias-border-l2,rgba(127,127,127,.45));color:var(--dsw-alias-label-secondary,#bdbdbd)}',
  '.bw-search-scope-on{border-color:var(--dsw-alias-brand-primary,#5b8def);color:var(--dsw-alias-label-primary,#e6e6e6)}',
  '.bw-search-scope:disabled{opacity:.5;cursor:default}',
  '.bw-search-scope-track{position:relative;flex:none;width:22px;height:12px;border-radius:6px;background:var(--dsw-alias-border-l3,rgba(127,127,127,.3));transition:background 120ms ease}',
  '.bw-search-scope-thumb{position:absolute;top:2px;left:2px;width:8px;height:8px;border-radius:50%;background:var(--dsw-alias-label-primary-foreground,#fff);transition:transform 120ms ease}',
  '.bw-search-scope-on .bw-search-scope-track{background:var(--dsw-alias-brand-primary,#5b8def)}',
  '.bw-search-scope-on .bw-search-scope-thumb{transform:translateX(10px)}',
  '.bw-search-list{flex:1;min-height:0;overflow-y:auto;padding:6px 8px 8px}',
  '.bw-search-section{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 6px 2px;font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  '.bw-search-status{font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
  '.bw-search-empty{padding:18px 10px;text-align:center;font-size:12px;color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  '.bw-search-hint{flex:none;padding:6px 12px 9px;border-top:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.2));font-size:11px;line-height:1.5;color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  // Hover is a pure CSS highlight: the pointer never drives a React update, so
  // the row under the cursor lights up on the next paint instead of waiting for
  // a continuous-priority render (which made fast mouse moves feel laggy).
  // While the pointer is inside the list it owns the highlight; the keyboard
  // active row keeps its tint only when the pointer is elsewhere.
  '.bw-search-row{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;padding:7px 8px;border:none;background:transparent;border-radius:8px;text-align:left;cursor:pointer;color:var(--dsw-alias-label-primary,#e6e6e6);font-family:inherit;transition:none}',
  '.bw-search-row-active{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.16))}',
  '.bw-search-list:hover .bw-search-row-active{background:transparent}',
  '.bw-search-list .bw-search-row:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.16))}',
  // After arrow-key navigation the keyboard tint wins over the pointer until the
  // pointer moves again (the component drops the -keys class on mousemove).
  '.bw-search-list-keys:hover .bw-search-row-active{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.16))}',
  '.bw-search-list-keys .bw-search-row:hover{background:transparent}',
  '.bw-search-row-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}',
  '.bw-search-row-title{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
  '.bw-search-row-snippet{font-size:11.5px;color:var(--dsw-alias-label-tertiary,#9a9a9a);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
  '.bw-search-row-ws{flex:none;max-width:120px;font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
  '.bw-search-row-archived,.bw-search-group-archived .bw-search-group-head{opacity:.68}',
  '.bw-search-archived-badge{flex:none;padding:1px 5px;border-radius:4px;font-size:10px;background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.16));color:var(--dsw-alias-label-tertiary,#9a9a9a)}',
  '.bw-search-unarchive{flex:none;padding:2px 7px;border-radius:5px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.3));background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.12));color:var(--dsw-alias-label-primary,#e6e6e6);font-size:11px;cursor:pointer;line-height:1.3}',
  '.bw-search-unarchive:hover{border-color:var(--dsw-alias-brand-primary,#5b8def);color:var(--dsw-alias-brand-primary,#5b8def)}',
  '.bw-search-archived-notice{color:var(--dsw-alias-status-warning,#e6a23c)}',
  '.bw-search-clear{flex:none;width:20px;height:20px;padding:0;border:none;border-radius:50%;background:transparent;color:var(--dsw-alias-label-tertiary,#9a9a9a);font-size:15px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}',
  '.bw-search-clear:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.18));color:var(--dsw-alias-label-primary,#e6e6e6)}',
  '.bw-search-row-current .bw-search-row-title{font-weight:600}',
  '.bw-search-current-badge{flex:none;padding:1px 5px;border-radius:4px;font-size:10px;background:var(--dsw-alias-brand-primary-alpha,rgba(91,141,239,.18));color:var(--dsw-alias-brand-primary,#5b8def)}',
  '.bw-search-status-dot{flex:none;width:6px;height:6px;border-radius:50%}',
  '.bw-search-status-ongoing{background:#f59e0b}',
  '.bw-search-status-warning{background:#eab308}',
  '.bw-search-status-failed{background:#ef4444}',
  '.bw-search-status-done{background:#22c55e}',
  '.bw-search-tabs{flex:none;display:flex;align-items:center;gap:4px;padding:6px 12px;border-bottom:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.18));overflow-x:auto}',
  '.bw-search-tab{flex:none;padding:3px 9px;border:none;border-radius:6px;background:transparent;color:var(--dsw-alias-label-tertiary,#9a9a9a);font-size:12px;font-family:inherit;cursor:pointer;line-height:1.4}',
  '.bw-search-tab:hover{color:var(--dsw-alias-label-primary,#e6e6e6);background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.12))}',
  '.bw-search-tab-active{background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.2));color:var(--dsw-alias-label-primary,#e6e6e6);font-weight:500}',
  '.bw-search-keys{flex:none;margin-left:auto;display:inline-flex;align-items:center;gap:3px}',
  '.bw-search-key{display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;padding:0 5px;border-radius:4px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.26));background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.12));color:var(--dsw-alias-label-tertiary,#9a9a9a);font-size:10.5px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;line-height:1}',
  '.bw-search-foot{flex:none;display:flex;align-items:center;gap:14px;padding:7px 12px;border-top:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.18));font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  '.bw-search-foot-item{display:inline-flex;align-items:center;gap:5px}',
  '.bw-search-info-btn{flex:none;width:22px;height:22px;padding:0;border:none;border-radius:6px;background:transparent;color:var(--dsw-alias-label-quaternary,#8a8a8a);cursor:pointer;display:inline-flex;align-items:center;justify-content:center}',
  '.bw-search-info-btn:hover,.bw-search-info-btn-active{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.16));color:var(--dsw-alias-label-primary,#e6e6e6)}',
  '.bw-search-info-tip{flex:none;padding:6px 12px;border-bottom:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.18));background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.1));font-size:11.5px;line-height:1.45;color:var(--dsw-alias-label-secondary,#b8b8b8)}',
  '.bw-search-row-idx{flex:none;min-width:26px;padding:1px 5px;border-radius:6px;background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.14));font-size:10.5px;text-align:center;color:var(--dsw-alias-label-tertiary,#9a9a9a);font-family:ui-monospace,SFMono-Regular,Menlo,monospace}',
  '.bw-dot{flex:none;width:6px;height:6px;border-radius:50%;background:transparent}',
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
  'html:not([data-bw-tabs-off]) header[data-window-drag]{position:relative}',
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
  'html:not([data-bw-tabs-off]) header[data-window-drag] [data-dsh-header-session-menu]{position:relative;left:auto;top:auto;margin:0;transform:none}',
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
  '.bw-tabbar{display:flex;align-items:center;gap:2px;min-width:0;max-width:52vw;-webkit-app-region:no-drag;app-region:no-drag}',
  // The row sizes to its chips instead of stretching to the whole bar: the "+"
  // then sits right after the last chip (browser-like, left-aligned) rather than
  // being pushed to the far right. It may still shrink when the chips exceed the
  // room, which is what turns on the horizontal scroll below.
  '.bw-tabs{display:flex;align-items:center;gap:2px;flex:0 1 auto;min-width:0;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;overscroll-behavior-x:contain;-webkit-app-region:no-drag;app-region:no-drag}',
  '.bw-tabs::-webkit-scrollbar{display:none}',
  '.bw-tabs[data-bw-fade-right="1"]:not([data-bw-fade-left="1"]){-webkit-mask-image:linear-gradient(to left,transparent,#000 16px);mask-image:linear-gradient(to left,transparent,#000 16px)}',
  '.bw-tabs[data-bw-fade-left="1"]:not([data-bw-fade-right="1"]){-webkit-mask-image:linear-gradient(to right,transparent,#000 16px);mask-image:linear-gradient(to right,transparent,#000 16px)}',
  '.bw-tabs[data-bw-fade-left="1"][data-bw-fade-right="1"]{-webkit-mask-image:linear-gradient(to right,transparent,#000 16px,#000 calc(100% - 16px),transparent);mask-image:linear-gradient(to right,transparent,#000 16px,#000 calc(100% - 16px),transparent)}',
  // A chip sizes to its own title (browser-style): flex-grow off, so a short
  // title stays short, while max-width caps long titles and shrink floors the
  // chip before the row scrolls. Both limits come from the tab settings.
  '.bw-tab{display:flex;align-items:center;gap:6px;flex:0 1 auto;min-width:var(--bw-tab-min,72px);max-width:var(--bw-tab-max,200px);padding:5px 4px 5px 8px;border-radius:6px;color:var(--dsw-alias-label-secondary,#b6b6b6);cursor:pointer;user-select:none}',
  '.bw-tab:hover{background:var(--dsw-alias-bg-layer-3,rgba(127,127,127,.08))}',
  '.bw-tab:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5b8def);outline-offset:-2px}',
  '.bw-tab-active{box-shadow:inset 0 -2px 0 var(--dsw-alias-brand-primary,#5b8def)}',
  '.bw-tab-active .bw-tab-label{color:var(--dsw-alias-brand-primary,#5b8def);font-weight:600}',
  '.bw-tab-dragging{opacity:.45}',
  '.bw-tab-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px;line-height:18px}',
  '.bw-tab-dot{flex:none;width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-label-caption,#8a8a8a);opacity:.55}',
  '.bw-tab-close{flex:none;appearance:none;border:0;background:none;color:inherit;cursor:pointer;font-size:14px;line-height:1;padding:1px 4px 2px;border-radius:4px;opacity:.45}',
  '.bw-tab:hover .bw-tab-close{opacity:1}',
  // Pinned chips carry a pin glyph where the close control would be, and never
  // grow a close control: the pin is the "keep this page" promise.
  '.bw-tab-pin{flex:none;display:grid;place-items:center;color:var(--dsw-alias-label-tertiary,#9a9a9a)}',
  '.bw-tab-close:hover{background:var(--dsw-alias-bg-layer-3,rgba(127,127,127,.16));color:var(--dsw-alias-label-primary,#e6e6e6)}',
  // "New session" at the end of the row: the same quiet 24px hit target as the
  // overflow chevron, but always present (the chevron only appears on overflow).
  // It lives outside .bw-tabs, so it never scrolls away with the chips.
  '.bw-tabs-new{flex:none;display:grid;place-items:center;width:24px;height:24px;padding:0;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-tertiary,#9a9a9a);cursor:pointer}',
  '.bw-tabs-new:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.15));color:var(--dsw-alias-label-primary,#e6e6e6)}',
  '.bw-tabs-new:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5b8def);outline-offset:-2px}',
  // Overflow trigger: the chevron sits at the end of the row (Firefox/Edge's
  // "list all tabs"), so a cut-off chip always has a visible way out.
  '.bw-tabs-more{flex:none;display:grid;place-items:center;width:24px;height:24px;padding:0;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-tertiary,#9a9a9a);cursor:pointer}',
  '.bw-tabs-more:hover,.bw-tabs-more-open{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.15));color:var(--dsw-alias-label-primary,#e6e6e6)}',
  '.bw-tabs-more:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5b8def);outline-offset:-2px}',
  // The overflow list: a fixed panel anchored to the chevron so neither the
  // header's clipping nor the row's scroll position can crop it.
  '.bw-tabs-menu-layer{position:fixed;inset:0;z-index:119;pointer-events:none;-webkit-app-region:no-drag;app-region:no-drag}',
  '.bw-tabs-menu-overlay{position:absolute;inset:0;pointer-events:auto}',
  '.bw-tabs-menu{position:fixed;z-index:120;-webkit-app-region:no-drag;app-region:no-drag;display:flex;flex-direction:column;min-width:232px;max-width:min(360px,calc(100vw - 16px));overflow:hidden;padding:4px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.3));border-radius:8px;background:var(--dsw-specific-menu,var(--dsw-alias-bg-overlay,rgba(28,28,32,.92)));-webkit-backdrop-filter:var(--dsh-any-blur-card-panels,blur(12px) saturate(1.15));backdrop-filter:var(--dsh-any-blur-card-panels,blur(12px) saturate(1.15));box-shadow:0 8px 24px rgba(0,0,0,.35);outline:none;pointer-events:auto}',
  '.bw-tabs-menu-head{flex:none;padding:4px 8px 5px;font-size:11px;line-height:16px;color:var(--dsw-alias-label-quaternary,#8a8a8a);user-select:none}',
  '.bw-tabs-menu-list{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow-y:auto;overscroll-behavior:contain}',
  '.bw-tabs-menu-row{flex:none;display:flex;align-items:center;gap:8px;height:28px;padding:0 4px 0 8px;border-radius:6px;color:var(--dsw-alias-label-primary,#e6e6e6);font-size:12.5px;cursor:pointer;user-select:none}',
  '.bw-tabs-menu-row:hover,.bw-tabs-menu-row-cursor{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.14))}',
  '.bw-tabs-menu-row-active{background:color-mix(in srgb,var(--dsw-alias-brand-primary,#5b8def) 12%,transparent)}',
  '.bw-tabs-menu-row-active .bw-tabs-menu-label{color:var(--dsw-alias-brand-primary,#5b8def);font-weight:600}',
  '.bw-tabs-menu-dot{flex:none;width:6px;height:6px;border-radius:50%;background:transparent}',
  '.bw-tabs-menu-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
  '.bw-tabs-menu-check{flex:none;display:grid;place-items:center;color:var(--dsw-alias-brand-primary,#5b8def)}',
  '.bw-tabs-menu-close{flex:none;width:20px;height:20px;padding:0;border:0;border-radius:4px;background:transparent;color:inherit;font-size:13px;line-height:1;cursor:pointer;opacity:.4}',
  '.bw-tabs-menu-row:hover .bw-tabs-menu-close,.bw-tabs-menu-row-cursor .bw-tabs-menu-close{opacity:1}',
  '.bw-tabs-menu-close:hover{background:var(--dsw-alias-bg-layer-3,rgba(127,127,127,.16));color:var(--dsw-alias-label-primary,#e6e6e6)}',
  '.bw-tabs-menu-hint{flex:none;margin-top:4px;padding:5px 8px 3px;border-top:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.18));font-size:11px;line-height:15px;color:var(--dsw-alias-label-quaternary,#8a8a8a);user-select:none}',
  // The plugin-drawn status dot (all three states): geometry only, the colour is
  // inline (one source of truth with the glow, see rows.js PULSE_COLORS).
  // display:inline-block is load-bearing — the dot sits inside the .bw-pulse
  // span, so it is NOT a grid item of the row icon, and an inline span would
  // ignore width/height (the dot then renders at zero size: invisible).
  '.bw-state-dot{display:inline-block;flex:none;width:6px;height:6px;border-radius:50%}',
  '.bw-session-row{font-size:12.5px;color:var(--dsw-alias-label-secondary,#b8b8b8);min-height:26px}',
  '.bw-sgroup-row{font-size:12.5px;color:var(--dsw-alias-label-tertiary,#9a9a9a);min-height:24px}',
  '.bw-sgroup-row:hover{color:var(--dsw-alias-label-secondary,#b8b8b8)}',
  '.bw-session-row:hover{color:var(--dsw-alias-label-primary,#e6e6e6)}',
  '.bw-empty{padding:28px 12px;text-align:center;font-size:12px;color:var(--dsw-alias-label-dimmed,#7a7a7a)}',
  '.bw-swatch{width:20px;height:20px;border-radius:6px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));cursor:pointer;flex:none;background:transparent;padding:0}',
  '.bw-swatch-active{outline:2px solid var(--dsw-alias-brand-primary,#5b8def);outline-offset:1px}',
  '.bw-color-input{width:36px;height:26px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:6px;background:transparent;cursor:pointer;padding:0}',
  '.bw-seg{display:flex;gap:6px;flex-wrap:wrap}',
  '.bw-seg-btn{height:24px;padding:0 10px;border-radius:6px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));background:transparent;color:var(--dsw-alias-label-secondary,#b8b8b8);font-size:12px;cursor:pointer;font-family:inherit}',
  '.bw-seg-btn:disabled{opacity:.45;cursor:default}',
  '.bw-seg-btn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.12))}',
  '.bw-seg-btn-active{background:var(--dsw-alias-brand-primary,#5b8def);border-color:transparent;color:var(--dsw-alias-brand-text,#fff)}',
  '.bw-seg-btn-active:hover{background:var(--dsw-alias-button-primary-hover,var(--dsw-alias-brand-primary,#5b8def));border-color:transparent}',
  '.bw-icon-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(30px,1fr));gap:4px}',
  '.bw-icon-cell{height:30px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:6px;background:transparent;display:grid;place-items:center;color:var(--dsw-alias-label-secondary,#b8b8b8);cursor:pointer;padding:0}',
  '.bw-icon-cell:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.12));color:var(--dsw-alias-label-primary,#e6e6e6)}',
  '.bw-icon-cell-active{border-color:var(--dsw-alias-brand-primary,#5b8def);color:var(--dsw-alias-label-primary,#e6e6e6);outline:2px solid var(--dsw-alias-brand-primary,#5b8def);outline-offset:-2px}',
  '.bw-icon-none{width:12px;height:2px;background:currentColor;border-radius:1px;opacity:.7}',
  '.bw-rgb-row{display:flex;gap:10px;align-items:center}',
  '.bw-rgb-label{display:flex;align-items:center;gap:4px;font-size:11px;color:var(--dsw-alias-label-tertiary,#9a9a9a)}',
  '.bw-rgb-input{width:52px;height:26px;box-sizing:border-box;background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.1));border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:6px;color:inherit;font-size:12px;padding:0 6px;font-family:inherit}',
  '.bw-ctx-overlay{position:fixed;inset:0;z-index:40}',
  '.bw-ctx-menu{position:fixed;min-width:170px;background:var(--dsw-specific-menu,var(--dsw-alias-bg-overlay,rgba(28,28,32,.72)));-webkit-backdrop-filter:var(--dsh-any-blur-card-panels,blur(12px) saturate(1.15));backdrop-filter:var(--dsh-any-blur-card-panels,blur(12px) saturate(1.15));border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.3));border-radius:8px;padding:4px;box-shadow:0 8px 24px rgba(0,0,0,.35);display:flex;flex-direction:column}',
  '.bw-ctx-item{display:flex;align-items:center;gap:8px;height:28px;padding:0 10px;border:none;background:transparent;color:var(--dsw-alias-label-primary,#e6e6e6);font-size:12.5px;border-radius:6px;cursor:pointer;text-align:left;font-family:inherit}',
  '.bw-ctx-item:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.14))}',
  '.bw-ctx-item:disabled{opacity:.45;cursor:default}',
  '.bw-ctx-heading{padding:6px 10px 4px;font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  '.bw-ctx-menu{max-height:calc(100vh - 16px);overflow-y:auto}',
  '.bw-archive-mark{flex:none;display:grid;place-items:center;color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  '.bw-session-row-archived .bw-row-label{color:var(--dsw-alias-label-tertiary,#9a9a9a)}',
  '.bw-empty .bw-btn{margin-top:10px}',
  '.bw-menu-label{flex:1}',
  '.bw-menu-icon{flex:none;width:14px;height:14px;display:grid;place-items:center;color:inherit}',
  '.bw-menu-pin{color:var(--dsw-alias-brand-primary,#5b8def)}',
  '.bw-workspace-group{display:flex;align-items:center;gap:6px;min-height:32px;margin-top:10px;padding:4px 8px;box-sizing:border-box;border-radius:6px;color:var(--dsw-alias-label-tertiary,#9a9a9a);font-size:12.5px;cursor:pointer}',
  '.bw-workspace-group:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.14))}',
  '.bw-workspace-group .bw-row-label{flex:0 1 auto}',
  '.bw-workspace-group:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5b8def);outline-offset:-2px}',
  '.bw-workspace-group-chevron{display:grid;place-items:center;transition:transform .12s}',
  '.bw-workspace-group-chevron-open{transform:rotate(90deg)}',
  '.bw-ctx-submenu{min-width:200px;max-width:min(280px,calc(100vw - 16px))}',
  '.bw-ctx-submenu .bw-menu-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
  '.bw-menu-shortcut{font-size:11px;color:var(--dsw-alias-label-tertiary,#9a9a9a)}',
  '.bw-notice{position:absolute;bottom:16px;left:8px;right:8px;padding:8px 10px;border-radius:6px;background:var(--dsw-alias-bg-overlay,#222);color:var(--dsw-alias-label-primary,#fff);box-shadow:0 4px 14px rgba(0,0,0,.2);font-size:12px;pointer-events:none;z-index:41}',
  '.bw-confirm-danger{background:var(--dsw-alias-state-error-primary,#d93025)!important;color:#fff!important}',
  '.bw-ctx-danger{color:var(--dsw-alias-state-error-primary,#f85149)}',
  '.bw-ctx-sep{height:1px;background:var(--dsw-alias-border-l1,rgba(127,127,127,.2));margin:4px 6px}',
  '.bw-settings{display:flex;flex-direction:column;gap:6px;max-width:640px}',
  // Settings → Plugins: the body our plugins.bundle.config slot renders on the
  // bundle's page.
  '.bw-plugin-config{display:flex;flex-direction:column;gap:2px;padding:4px 0 8px}',
  '.bw-setting-row{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;font-size:13px;line-height:1.5;color:var(--dsw-alias-label-secondary,#b8b8b8)}',
  '.bw-setting-label{flex:1;min-width:0;font-size:13px;line-height:1.5;color:var(--dsw-alias-label-secondary,#b8b8b8)}',
  '.bw-switch{box-sizing:border-box;position:relative;flex:0 0 auto;width:36px;height:20px;padding:2px;border:0;border-radius:10px;background:var(--dsw-alias-border-l3,rgba(127,127,127,.3));cursor:pointer;transition:background 120ms ease}',
  '.bw-switch:hover{background:var(--dsw-alias-label-dimmed,#7a7a7a)}',
  '.bw-switch-on{background:var(--dsw-alias-brand-primary,#5b8def)}',
  '.bw-switch:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5b8def);outline-offset:2px}',
  '.bw-switch-thumb{display:block;width:16px;height:16px;border-radius:50%;background:var(--dsw-alias-label-primary-foreground,#fff);transition:transform 120ms ease}',
  '.bw-switch-on .bw-switch-thumb{transform:translateX(16px)}',
  '.bw-plugin-body .bw-hint{font-size:12px;color:var(--dsw-alias-label-tertiary,#9a9a9a)}',
  '.bw-rail{display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px 0}',
  '.bw-rail-btn{width:36px;height:36px;border:none;background:transparent;border-radius:8px;display:grid;place-items:center;color:var(--dsw-alias-label-secondary,#b8b8b8);cursor:pointer;padding:0}',
  '.bw-rail-btn:hover{background:var(--dsw-specific-sidebar-nav-item-hover,var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.12)));color:var(--dsw-alias-label-primary,#e6e6e6)}',
  '.bw-modal-body{display:flex;flex-direction:column;gap:10px;min-width:300px;max-width:380px;box-sizing:border-box}',
  '.bw-field{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--dsw-alias-label-secondary,#b8b8b8)}',
  '.bw-hint{font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a);line-height:1.5;white-space:normal;word-break:break-word}',
  '.bw-path-echo{font-size:11px;color:var(--dsw-alias-label-tertiary,#9a9a9a);word-break:break-all;max-width:380px}',
  // Browse-only Hosts get an in-app directory picker: a scrollable crumb
  // trail, one level of folders, and an explicit pick action. It is the
  // fallback for `directoryPicker.pick` being refused; the native chooser
  // remains the first interaction on Hosts that serve it.
  '.bw-browse-body{max-width:440px;gap:8px}',
  '.bw-browse-crumbs{display:flex;align-items:center;gap:2px;overflow-x:auto;white-space:nowrap;padding:1px 0;scrollbar-width:thin}',
  '.bw-browse-crumb-seat{display:inline-flex;align-items:center;gap:2px;flex:none}',
  '.bw-browse-crumb-sep{color:var(--dsw-alias-label-quaternary,#8a8a8a);font-size:11px}',
  '.bw-browse-crumb{border:none;background:transparent;padding:1px 3px;border-radius:4px;color:var(--dsw-alias-label-tertiary,#9a9a9a);font-family:inherit;font-size:11px;cursor:pointer;max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
  '.bw-browse-crumb:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.15));color:var(--dsw-alias-label-primary,#e6e6e6)}',
  '.bw-browse-crumb:disabled{opacity:.5;cursor:default}',
  '.bw-browse-crumb-current{color:var(--dsw-alias-label-primary,#e6e6e6);font-weight:500}',
  '.bw-browse-list{display:flex;flex-direction:column;gap:1px;max-height:min(42vh,260px);overflow-y:auto;padding:2px 0;border-top:1px solid var(--dsw-alias-border-l2,rgba(127,127,127,.18));border-bottom:1px solid var(--dsw-alias-border-l2,rgba(127,127,127,.18))}',
  '.bw-browse-row-seat{display:block}',
  '.bw-browse-row{min-height:30px}',
  '.bw-browse-row-arrow{flex:none;display:grid;place-items:center;color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  '.bw-browse-tools{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
  '.bw-browse-hidden{border:none;background:transparent;padding:0;color:var(--dsw-alias-label-quaternary,#8a8a8a);font-family:inherit;font-size:11px;cursor:pointer}',
  '.bw-browse-hidden:hover{color:var(--dsw-alias-label-secondary,#b8b8b8)}',
  '.bw-browse-hidden-on{color:var(--dsw-alias-brand-primary,#5b8def)}',
  '.bw-browse-spacer{flex:1}',
  '.bw-browse-new{display:flex;align-items:center;gap:6px}',
  '.bw-browse-new .bw-input{flex:1;min-width:0}',
  '.bw-browse-error{display:flex;flex-direction:column;gap:4px}',
  '.bw-browse-error-actions{display:flex;justify-content:flex-end}',
  '.bw-modal-actions{display:flex;justify-content:flex-end;gap:8px}',
  '.bw-btn{height:28px;padding:0 14px;border-radius:6px;font-size:12.5px;cursor:pointer;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));background:transparent;color:var(--dsw-alias-label-primary,#e6e6e6);font-family:inherit}',
  '.bw-btn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.12))}',
  '.bw-btn-primary{background:var(--dsw-alias-brand-primary,#5b8def);border-color:transparent;color:var(--dsw-alias-brand-text,#fff)}',
  '.bw-btn-primary:hover{background:var(--dsw-alias-button-primary-hover,var(--dsw-alias-brand-primary,#5b8def))}',
  '.bw-btn:disabled{opacity:.5;cursor:default}',
  '.bw-error-text{font-size:12.5px;color:var(--dsw-alias-state-error-primary,#f85149);word-break:break-all;max-width:380px}',
  '.bw-dialog-input-row{display:flex;gap:6px;align-items:center}',
  // Add-workspace destination pickers: a real click-to-select list (the
  // native <datalist> popup the field used before rendered outside the
  // dialog, needed typing, and covered the footer buttons). The list is
  // in-flow under its trigger and scrolls inside a fixed max-height, so
  // the dialog stays clear of the viewport.
  // The name-path control carries its chevron INSIDE the box, exactly like
  // the section trigger above it: one control shape per dialog, no second
  // outlined button sitting beside the field.
  '.bw-picker{position:relative}',
  '.bw-field-row{position:relative;min-width:0}',
  '.bw-field-row .bw-input{display:block;width:100%;padding-right:26px}',
  '.bw-field-caret{position:absolute;right:3px;top:50%;transform:translateY(-50%);width:20px;height:20px;display:grid;place-items:center;padding:0;border:none;border-radius:5px;background:transparent;color:var(--dsw-alias-label-tertiary,#9a9a9a);cursor:pointer}',
  '.bw-field-caret:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.15));color:var(--dsw-alias-label-primary,#e6e6e6)}',
  '.bw-field-caret:disabled{opacity:.5;cursor:default}',
  '.bw-picker-trigger{display:flex;align-items:center;gap:6px;width:100%;box-sizing:border-box;height:26px;padding:0 8px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:6px;background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.1));color:var(--dsw-alias-label-primary,#e6e6e6);font-family:inherit;font-size:12px;text-align:left;cursor:pointer}',
  '.bw-picker-trigger:hover{border-color:var(--dsw-alias-border-l2,rgba(127,127,127,.4))}',
  '.bw-picker-trigger[aria-expanded="true"]{border-color:var(--dsw-alias-brand-primary,#5b8def)}',
  '.bw-picker-trigger:disabled{opacity:.5;cursor:default}',
  '.bw-picker-value{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
  '.bw-picker-value-muted{color:var(--dsw-alias-label-tertiary,#9a9a9a)}',
  '.bw-picker-caret{flex:none;display:grid;place-items:center;color:var(--dsw-alias-label-tertiary,#9a9a9a)}',
  // The raised list surface: the dialog itself sits on bg-layer-2, so the list uses the overlay surface plus its own border/shadow to separate from the card underneath.
  // It is a FIXED popover (geometry written inline by PickerList): the
  // dialog keeps its height while a list is open, and the modal card's
  // overflow:hidden cannot crop it.
  '.bw-picker-list{position:fixed;z-index:1100;display:flex;flex-direction:column;overflow-y:auto;padding:4px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:8px;background:var(--dsw-alias-bg-overlay,rgba(127,127,127,.08));box-shadow:0 6px 18px rgba(0,0,0,.16)}',
  '.bw-picker-row{display:flex;align-items:center;gap:6px;width:100%;box-sizing:border-box;min-height:26px;padding:0 6px;border:none;border-radius:6px;background:transparent;color:var(--dsw-alias-label-primary,#e6e6e6);font-family:inherit;font-size:12px;text-align:left;cursor:pointer}',
  '.bw-picker-row:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.15))}',
  '.bw-picker-row:disabled{opacity:.5;cursor:default}',
  '.bw-picker-row-on{background:color-mix(in srgb,var(--dsw-alias-brand-primary,#5b8def) 14%,transparent)}',
  '.bw-picker-check{flex:none;width:14px;display:grid;place-items:center;color:var(--dsw-alias-brand-primary,#5b8def)}',
  '.bw-picker-row-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
  '.bw-picker-heading{padding:6px 6px 2px;font-size:11px;font-weight:600;letter-spacing:.02em;color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  '.bw-picker-empty{padding:4px 6px;font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  '.bw-picker-new{display:flex;align-items:center;gap:6px;padding:4px 2px 2px}',
  '.bw-picker-new .bw-input{flex:1;min-width:0}',
  '.bw-picker-error{padding:4px 6px 0;font-size:11px;color:var(--dsw-alias-state-error-primary,#f85149)}',
  '.bw-btn-sm{height:24px;padding:0 10px;font-size:12px}',
  '.bw-preview-line{font-size:11px;color:var(--dsw-alias-label-tertiary,#9a9a9a);word-break:break-all}',
  '.bw-glow-row{display:flex;align-items:center;gap:10px}',
  '.bw-slider{flex:1;accent-color:var(--dsw-alias-brand-primary,#5b8def);height:22px}',
  '.bw-glow-value{min-width:44px;text-align:right;font-size:12px;color:var(--dsw-alias-label-secondary,#b8b8b8);font-variant-numeric:tabular-nums}',
  '.bw-preview{display:flex;align-items:center;gap:8px;padding:6px 8px;border:1px dashed var(--dsw-alias-border-l2,rgba(127,127,127,.3));border-radius:6px;min-height:28px}',
  '.bw-preview-icon{flex:none;display:grid;place-items:center;width:20px;height:20px;color:var(--dsw-alias-label-primary,#e6e6e6)}',
  '.bw-preview-icon svg{width:18px;height:18px}',
  '.bw-preview-label{font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:18px}',
  '.bw-pulse{display:inline-flex;align-items:center;justify-content:center;animation:bw-breathe 1.8s ease-in-out infinite}',
  '@keyframes bw-breathe{0%,100%{filter:drop-shadow(0 0 1px var(--bw-pulse-color));opacity:.55}50%{filter:drop-shadow(0 0 6px var(--bw-pulse-color));opacity:1}}',
  '.bw-pulse-text{animation:bw-breathe-text 1.8s ease-in-out infinite}',
  '@keyframes bw-breathe-text{0%,100%{text-shadow:0 0 1px var(--bw-pulse-color);opacity:.65}50%{text-shadow:0 0 7px var(--bw-pulse-color);opacity:1}}',
  '.bw-pin-mark{flex:none;display:grid;place-items:center;color:var(--dsw-alias-brand-primary,#5b8def)}',
  '.bw-session-row-pinned{box-shadow:inset 2px 0 0 var(--dsw-alias-brand-primary,#5b8def);background:color-mix(in srgb,var(--dsw-alias-brand-primary,#5b8def) 9%,transparent)}',
  '.bw-session-row-pinned:hover{background:color-mix(in srgb,var(--dsw-alias-brand-primary,#5b8def) 13%,transparent)}',
  '.bw-row-current.bw-session-row-pinned{background:color-mix(in srgb,var(--dsw-specific-sidebar-nav-item-active,rgba(91,141,239,.16)) 55%,var(--dsw-alias-brand-primary,#5b8def) 9%)}',
  // "Needs you" overview: header + the same session rows as the tree, so the
  // header carries the count even while collapsed. The × stays out of the way
  // until the header is hovered.
  '.bw-pending-section{flex:none;margin:0 0 4px;padding:0 0 4px;border-bottom:1px solid var(--dsw-alias-border-l2,rgba(127,127,127,.18))}',
  '.bw-pending-header{display:flex;align-items:center;gap:4px;padding:6px 4px 2px;font-size:11px;font-weight:600;letter-spacing:.02em;color:var(--dsw-alias-label-quaternary,#8a8a8a);user-select:none;cursor:pointer;border-radius:6px}',
  '.bw-pending-header:hover{color:var(--dsw-alias-label-secondary,#b8b8b8)}',
  '.bw-pending-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
  '.bw-pending-flag{flex:none;font:inherit;font-size:10px;line-height:14px;padding:0 5px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:999px;background:transparent;color:var(--dsw-alias-label-quaternary,#8a8a8a);cursor:pointer}',
  '.bw-pending-flag:hover{color:var(--dsw-alias-label-secondary,#b8b8b8);border-color:var(--dsw-alias-border-l2,rgba(127,127,127,.4))}',
  '.bw-pending-header .bw-chevron{color:inherit}',
  '.bw-pending-hide{width:18px;height:18px;opacity:0}',
  '.bw-pending-header:hover .bw-pending-hide,.bw-pending-hide:focus-visible{opacity:1}',
  '.bw-pinned-section{flex:none;margin:0 6px 4px;padding:0 0 4px;border-bottom:1px solid var(--dsw-alias-border-l2,rgba(127,127,127,.18))}',
  '.bw-pinned-header{display:flex;align-items:center;gap:5px;padding:8px 4px 3px;font-size:11px;font-weight:600;letter-spacing:.02em;color:var(--dsw-alias-label-quaternary,#8a8a8a);user-select:none}',
  '.bw-pinned-header .bw-pin-mark{color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  '.bw-pin-ind{flex:none;display:inline-flex;align-items:center;gap:2px;color:var(--dsw-alias-brand-primary,#5b8def);font-size:10.5px;font-variant-numeric:tabular-nums}',
  // Pinned-tray rows keep the title readable in the narrow sidebar: the
  // workspace tag shrinks to a compact pill, the title guarantees a
  // minimal readable width, and under ~280px containers the relative
  // time hides in favor of the tag (container query; older engines just
  // show both and squeeze the tag instead).
  '.bw-pinned-ws-tag{flex:none;max-width:84px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;line-height:16px;color:var(--dsw-alias-label-quaternary,#8a8a8a);border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:4px;padding:0 4px}',
  // Badge text ships as generated content (see renderWsTag): a real text
  // child inside a session row reads as a workspace label to the third-party
  // context-menu plugin and would swap the session menu for the workspace one.
  '.bw-pinned-ws-tag::after{content:attr(data-tag)}',
  '.bw-bucket-header{display:flex;align-items:center;gap:5px;padding:8px 4px 3px;font-size:11px;font-weight:600;letter-spacing:.02em;color:var(--dsw-alias-label-quaternary,#8a8a8a);user-select:none}',
  '.bw-sort-menu-item{display:flex;align-items:center;gap:8px}',
  '.bw-sort-menu-check{flex:none;width:14px;display:grid;place-items:center;color:var(--dsw-alias-brand-primary,#5b8def)}',
  '.bw-ctx-subitem{padding-left:26px;font-size:12px;color:var(--dsw-alias-label-secondary,#b8b8b8)}',
  '.bw-tray-row .bw-row-label{min-width:56px}',
  '@container (max-width: 280px){.bw-tray-row .bw-row-time{display:none}}',
  // Timeline rows show the relative time by default and swap to the
  // workspace tag on hover (time already hides via .bw-row:hover rules).
  '.bw-ws-tag-hover{display:none}',
  '.bw-row:hover .bw-ws-tag-hover{display:inline-block}',
  // Our timeline bubbles: the primitives bubble is translucent by token
  // and washes out over theme wallpapers — re-surface it with the same
  // tokens as the context menu (opaque overlay + blur + label color).
  // Scoped to OUR bubbles only (direct children of our tree/section),
  // so official tooltips elsewhere are untouched.
  '.bw-tree > span[data-side], .bw-pinned-section > span[data-side]{background:var(--dsw-specific-menu,var(--dsw-alias-bg-overlay,rgba(28,28,32,.88)));color:var(--dsw-alias-label-primary,#e6e6e6);-webkit-backdrop-filter:var(--dsh-any-blur-card-panels,blur(12px) saturate(1.15));backdrop-filter:var(--dsh-any-blur-card-panels,blur(12px) saturate(1.15));box-shadow:0 8px 24px rgba(0,0,0,.4);padding:6px 10px;font-size:12px;line-height:18px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.3))}',
  '.bw-seg-btn .bw-pin-mark{color:currentColor}',
  // ---- row density (B10) ---------------------------------------------------
  // Three tiers, applied as one class on the sidebar root. Only row metrics
  // change: the tree, chips and menus keep their sizes, so the density reads as
  // "more rows fit" without turning the whole panel into small print.
  '.bw-density-compact .bw-header{padding:8px 10px 2px}',
  '.bw-density-compact .bw-row{min-height:24px;font-size:12.5px}',
  '.bw-density-compact .bw-session-row{min-height:22px;font-size:12px}',
  '.bw-density-compact .bw-sgroup-row{min-height:21px}',
  '.bw-density-compact .bw-workspace-group{min-height:28px;margin-top:6px}',
  '.bw-density-compact .bw-tree{padding-bottom:8px}',
  '.bw-density-dense .bw-header{padding:6px 10px 1px}',
  '.bw-density-dense .bw-row{min-height:21px;gap:4px;font-size:12px}',
  '.bw-density-dense .bw-session-row{min-height:20px;font-size:11.5px}',
  '.bw-density-dense .bw-sgroup-row{min-height:19px}',
  '.bw-density-dense .bw-workspace-group{min-height:24px;margin-top:4px;font-size:12px}',
  '.bw-density-dense .bw-row-time,.bw-density-dense .bw-row-count,.bw-density-dense .bw-count-pill{font-size:10px}',
  '.bw-density-dense .bw-tree{padding-bottom:6px}',
  // ---- emoji glyphs (B10 appearance) --------------------------------------
  // An emoji replaces the folder / workspace SVG; line-height 1 keeps the row
  // height identical to an icon row at every density.
  '.bw-emoji{display:inline-flex;align-items:center;justify-content:center;font-size:14px;line-height:1}',
  '.bw-emoji-grid{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}',
  '.bw-emoji-cell{width:28px;height:28px;display:grid;place-items:center;padding:0;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:6px;background:transparent;cursor:pointer;font-size:15px;line-height:1}',
  '.bw-emoji-cell:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.12))}',
  '.bw-emoji-cell-active{border-color:var(--dsw-alias-brand-primary,#5b8def);outline:2px solid var(--dsw-alias-brand-primary,#5b8def);outline-offset:-2px}',
  // ---- pinned workspaces (B10) --------------------------------------------
  '.bw-workspace-pinned{box-shadow:inset 2px 0 0 color-mix(in srgb,var(--dsw-alias-brand-primary,#5b8def) 70%,transparent)}',
  '.bw-pinned-ws-section{flex:none;margin:0 6px 6px;padding:0 0 4px;border-bottom:1px solid var(--dsw-alias-border-l2,rgba(127,127,127,.18))}',
  '.bw-pinned-ws-header{display:flex;align-items:center;gap:5px;padding:6px 4px 2px;font-size:11px;font-weight:600;letter-spacing:.02em;color:var(--dsw-alias-label-quaternary,#8a8a8a);user-select:none}',
  // ---- load-more footer (B11) ---------------------------------------------
  // Serious-looking but quiet: one line that says how many rows remain and
  // loads the next tier when it scrolls into view.
  '.bw-more{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:1px 0;padding:4px 10px 4px 26px;border-radius:6px;font-size:11px;color:var(--dsw-alias-label-quaternary,#8a8a8a);cursor:pointer;user-select:none}',
  '.bw-more:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.1));color:var(--dsw-alias-label-secondary,#b8b8b8)}',
  '.bw-more:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5b8def);outline-offset:-2px}',
  '.bw-more-count{font-variant-numeric:tabular-nums}',
  // ---- search: grouped content hits + commands (B11) ----------------------
  // A content hit is a message inside a session, so the panel groups hits
  // under one session header and nests assistant paragraphs under the user
  // question they answer. Marks come from FTS5's snippet delimiters.
  '.bw-search-group{margin:2px 0 2px}',
  '.bw-search-group-head{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;padding:5px 8px 3px;border:none;background:transparent;color:var(--dsw-alias-label-secondary,#b8b8b8);font-family:inherit;font-size:11px;text-align:left;cursor:pointer;border-radius:6px}',
  '.bw-search-group-head:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.1))}',
  '.bw-search-group-title{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;font-size:12px;color:var(--dsw-alias-label-primary,#e6e6e6)}',
  '.bw-search-group-ws{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10.5px;color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  '.bw-search-group-count{flex:none;margin-left:auto;font-size:10.5px;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  '.bw-search-hit-row{display:flex;align-items:flex-start;gap:6px;padding:3px 8px 3px 38px;font-size:11.5px;line-height:16px;color:var(--dsw-alias-label-secondary,#b8b8b8)}',
  '.bw-search-hit-row-sub{padding-left:50px}',
  '.bw-search-hit-role{flex:none;margin-top:1px;font-size:9.5px;line-height:14px;padding:0 4px;border-radius:4px;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.28));color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  '.bw-search-hit-text{flex:1;min-width:0;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;cursor:pointer}',
  '.bw-search-hit-text:hover{color:var(--dsw-alias-label-primary,#e6e6e6)}',
  '.bw-search-hit-time{flex:none;margin-left:auto;font-size:10px;color:var(--dsw-alias-label-quaternary,#8a8a8a);font-variant-numeric:tabular-nums}',
  '.bw-search-mark{background:color-mix(in srgb,var(--dsw-alias-state-business-primary,#ffb02e) 34%,transparent);border-radius:2px;color:inherit;padding:0 1px}',
  '.bw-search-command{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;padding:6px 8px;border:none;border-radius:6px;background:transparent;color:var(--dsw-alias-label-primary,#e6e6e6);font-family:inherit;font-size:12.5px;text-align:left;cursor:pointer}',
  '.bw-search-command:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.14))}',
  '.bw-search-command-hint{flex:none;margin-left:auto;font-size:10.5px;color:var(--dsw-alias-label-quaternary,#8a8a8a)}',
  '.bw-search-command-icon{flex:none;display:grid;place-items:center;width:14px;height:14px;color:var(--dsw-alias-label-tertiary,#9a9a9a)}',
  // Jump-to-hit flash: the conversation view is the host's, so the marker is a
  // transient class on the nearest message container rather than a change of
  // markup. It fades out on its own; nothing is left behind.
  '@keyframes bw-hit-flash{0%{background:color-mix(in srgb,var(--dsw-alias-brand-primary,#5b8def) 26%,transparent)}100%{background:transparent}}',
  '.bw-hit-flash{animation:bw-hit-flash 2.2s ease-out;border-radius:8px;box-shadow:0 0 0 2px color-mix(in srgb,var(--dsw-alias-brand-primary,#5b8def) 55%,transparent)}',
].join('')
