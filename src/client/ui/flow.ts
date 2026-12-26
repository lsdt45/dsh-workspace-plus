/** The add-workspace flow: directory pick, destination section picker and parent-group path picker. */

import { React, E, ui } from '../platform.ts'
import { cls, basename, splitTitleSegs, normPath } from '../core/text.ts'
import { autoColorFor } from '../core/appearance.ts'
import { isBrowseOnlyPicker } from '../core/picker.ts'
import { folderPaths } from '../core/tree.ts'
import { messageOf } from '../host.ts'
import { zh } from '../i18n/zh.ts'
import { icon } from '../icons.ts'
import { BTN, PickerList, StyleNode } from '../ui/base.ts'
import { DirectoryBrowser } from './directory-browser.ts'


/**
 * Render crash insurance: dsh boots all-or-nothing (one failed entry
 * fails the whole web boot) and React unmounts the root on an uncaught
 * render error — so our registrations render behind this boundary and a
 * bug degrades to "region renders nothing", never a blank application.
 */


/** A section the flow stores on the workspace, either an existing one or a pending new one. */
interface FlowSection {
  id?: string
  name?: string
  isNew?: boolean
}

/**
 * Props of {@link BetterFlow}. The host callbacks are injected and untyped at
 * this boundary; the flow types its own state and the seam it calls.
 */
interface BetterFlowProps {
  open: boolean
  busy?: boolean
  initialParent?: string
  actions?: any
  onPicked?: (path: string) => void
  onCancel: () => void
  onError: (message: string) => void
  createWorkspace: (input: { path: string }) => Promise<any>
  renameWorkspace: (workspaceId: string, title: string) => Promise<any>
  pickDirectory: () => Promise<string | null | undefined>
  /**
   * The shipped directory-flow occupant, read live off the slot ledger: the
   * host's own picking surface (OS chooser or in-app browse dialog). Present
   * on a composed host; when it is absent the flow falls back to
   * {@link BetterFlowProps.pickDirectory} and this plugin's own browser.
   */
  readOfficialFlow?: () => { component: any; face: Record<string, unknown> } | null
  /** Browse-primitive fallback for a host whose composed picker serves `browse`. */
  listDirectory?: (path?: string, signal?: any) => Promise<any>
  createDirectory?: (path: string, name: string) => Promise<string>
  useWorkspaces?: (selector: (state: any) => any) => any
  useStore?: (selector: (state: any) => any) => any
  /** Give the newly created workspace / parent folder a stable colour. */
  autoColor?: boolean
  t: (key: string, params?: Record<string, string | number>) => string
}

/**
 * Crash insurance for the shipped occupant rendered by this flow.
 *
 * The slot renderer wraps every entry in its own boundary; rendering an
 * occupant COMPONENT directly (the only route left to this seat, see
 * {@link BetterFlowProps.readOfficialFlow}) bypasses that, so a throw inside
 * the host's component would escape into this plugin's region boundary and
 * blank the whole sidebar instead of the one dialog. The occupant is the
 * host's own shipped code and this path is expected to stay cold; the cost is
 * one class, and a failure closes the flow rather than leaving it open with
 * nothing to click.
 */
let FlowBoundary: any = null
const flowBoundaryOf = (): any => {
  if (FlowBoundary === null) {
    FlowBoundary = class FlowBoundary extends (React.Component as any) {
      state: any
      props: any
      constructor(props: any) {
        super(props)
        this.state = { failed: false }
      }
      static getDerivedStateFromError() { return { failed: true } }
      componentDidCatch(error: unknown, info: unknown) {
        console.error('[dsh-workspace-plus] shipped directory flow failed to render', error, info)
        try {
          if (typeof this.props.onFail === 'function') this.props.onFail()
        } catch { /* the boundary itself must never throw */ }
      }
      render() { return this.state.failed ? null : this.props.children }
    }
  }
  return FlowBoundary
}

/**
 * The add-workspace picking interaction: the host's own directory surface,
 * then a small parent-group popup, then create + rename with the chosen
 * prefix.
 *
 * Picking is deliberately delegated. The sidebar replaced the shipped
 * browser, so the host's directory-flow hole is still owned by that browser
 * and this seat cannot render it — but the occupant is on the slot ledger and
 * is rendered here through {@link BetterFlowProps.readOfficialFlow}: the OS
 * chooser on a native host, the shipped in-app dialog on a browse host, both
 * driven by the host's own code. Only a composition with no such occupant
 * falls back to {@link BetterFlowProps.pickDirectory} and, for a browse-only
 * refusal, the plugin's small in-app browser.
 */
export function BetterFlow(props: BetterFlowProps) {
  const { open, busy, onPicked, onCancel, onError, createWorkspace, renameWorkspace, pickDirectory, listDirectory, createDirectory, useWorkspaces, useStore, autoColor, t, readOfficialFlow } = props
  const initialParent = props.initialParent || ''
  const actions = props.actions
  const [phase, setPhase] = React.useState('idle') // idle | flow | picking | browsing | picked | submitting
  const [pickedPath, setPickedPath] = React.useState('')
  const [parentInput, setParentInput] = React.useState('')
  // Destination state. The 分区 (section) is CLICKED out of the store's
  // section list — the field used to be a native <datalist>, whose popup
  // the browser renders outside the dialog: it needed typing before it
  // showed anything and covered the footer buttons. The name-path group
  // keeps its free-text semantics and now suggests the same way.
  const [sectionPick, setSectionPick] = React.useState(null) // null | { id, name } | { name, isNew: true }
  const [sectionOpen, setSectionOpen] = React.useState(false)
  const [sectionNewOpen, setSectionNewOpen] = React.useState(false)
  const [sectionDraft, setSectionDraft] = React.useState('')
  const [sectionError, setSectionError] = React.useState('')
  const [pathOpen, setPathOpen] = React.useState(false)
  const sectionBoxRef = React.useRef(null)
  const pathBoxRef = React.useRef(null)
  // Anchors the fixed dropdown panels are positioned against.
  const sectionTriggerRef = React.useRef(null)
  const pathAnchorRef = React.useRef(null)
  // The ledger reader rides a ref: the open effect must see the occupant that
  // is live NOW (an HMR reload replaces it) without re-arming on every parent
  // render — a re-run there would launch a second chooser.
  const officialRef = React.useRef(readOfficialFlow)
  officialRef.current = readOfficialFlow
  // All hooks run before any early return: the flow unmounts its dialog
  // while closed, but its hook sequence must stay stable.
  const snapshotItems = typeof useWorkspaces === 'function' ? useWorkspaces(s => s.items) : []
  const storeFolders = folderPaths(typeof useStore === 'function' ? useStore(s => s.folders) : undefined)
  const storedSections = typeof useStore === 'function' ? (useStore(s => s.workspaceGroups) || []) : []
  const sections: FlowSection[] = React.useMemo(() => (
    Array.isArray(storedSections)
      ? storedSections.slice().sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'zh'))
      : []
  ), [storedSections])
  // Sections are written through the view store's actions; without that
  // seat (a host that mounts this flow alone) the field is hidden rather
  // than shown dead.
  const canAssignSection = !!(actions && typeof actions.assignWorkspaceGroup === 'function')
  // The shipped occupant, read during render so a ledger change swaps the
  // host's surface in place. Only meaningful while the flow waits on it.
  const officialFlow = phase === 'flow' && typeof readOfficialFlow === 'function' ? readOfficialFlow() : null
  // An occupant that unloaded mid-interaction (HMR, a host tearing the picker
  // down) leaves nobody to answer the request: withdraw it, exactly like the
  // shipped owner does, instead of leaving a modal-less flow stuck open.
  React.useEffect(() => {
    if (phase === 'flow' && officialFlow === null) onCancel()
  }, [phase, officialFlow])

  React.useEffect(() => {
    if (!open) {
      setPhase('idle')
      setPickedPath('')
      setParentInput('')
      setSectionPick(null)
      setSectionOpen(false)
      setSectionNewOpen(false)
      setSectionDraft('')
      setSectionError('')
      setPathOpen(false)
      return
    }
    // A composed host ships the picking surface itself; render that occupant
    // and let its own answer drive this flow (see readOfficialFlow).
    const official = typeof officialRef.current === 'function' ? officialRef.current() : null
    if (official !== null) { setPhase('flow'); return }
    let alive = true
    setPhase('picking')
    Promise.resolve()
      .then(() => pickDirectory())
      .then((path) => {
        if (!alive) return
        if (!path) { onCancel(); return }
        setPickedPath(String(path))
        setParentInput(initialParent)
        setPhase('picked')
      })
      .catch((reason) => {
        if (!alive) return
        // A browse-only Host answers the native verb with
        // `directory-picker/unavailable` and names the served kind. That is the
        // one failure this flow can recover from: switch to the in-app browser
        // instead of surfacing an error the operator cannot act on.
        if (typeof listDirectory === 'function' && isBrowseOnlyPicker(reason)) {
          setPhase('browsing')
          return
        }
        setPhase('idle')
        onError(messageOf(reason))
      })
    return () => { alive = false }
  }, [open])

  // One document-level pointerdown closes whichever picker is open; both
  // lists live INSIDE their field box, so a row click never closes first.
  React.useEffect(() => {
    if (!open) return
    const onPointerDown = (event: any) => {
      const node = event.target
      if (!(node instanceof Node)) return
      if (sectionBoxRef.current && sectionBoxRef.current.contains(node)) return
      if (pathBoxRef.current && pathBoxRef.current.contains(node)) return
      setSectionOpen(false)
      setPathOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  if (!open) return null
  if (phase === 'flow') {
    // Read above; a null occupant is withdrawn by the effect (render nothing
    // rather than a dead dialog this frame).
    if (officialFlow === null) return null
    // The face FIRST and this flow's conversation after it: the occupant's
    // own props must never override the owner callbacks driving this dialog.
    // The boundary keeps a throw inside the shipped component from taking the
    // whole sidebar down (see flowBoundaryOf).
    const Boundary = flowBoundaryOf()
    return E(Boundary, {
      key: 'bw-official-flow',
      onFail: () => { setPhase('idle'); onCancel() },
    }, E(officialFlow.component, {
      ...officialFlow.face,
      open: true,
      busy: busy === true,
      onPicked: (path: any) => {
        // A shipped chooser reports a dismissal as an empty answer.
        if (path === null || path === undefined || path === '') { onCancel(); return }
        setPickedPath(String(path))
        setParentInput(initialParent)
        setPhase('picked')
      },
      onCancel,
      onError: (reason: any) => {
        // A composed occupant whose pick the Host refuses for the OTHER
        // capability (a mismatched composition) still has a way forward: this
        // plugin's own in-app browser over the same browse primitives.
        if (typeof listDirectory === 'function' && isBrowseOnlyPicker(reason)) {
          setPhase('browsing')
          return
        }
        setPhase('idle')
        onError(typeof reason === 'string' ? reason : messageOf(reason))
      },
    }))
  }
  if (phase === 'browsing') {
    if (typeof listDirectory !== 'function') return null
    return E(DirectoryBrowser, {
      listDirectory,
      createDirectory,
      onPicked: (path: string) => {
        setPickedPath(String(path))
        setParentInput(initialParent)
        setPhase('picked')
      },
      onCancel,
      t,
    })
  }
  if (phase !== 'picked' && phase !== 'submitting') return null

  const folderOptions = (() => {
    const set = new Set<string>(storeFolders)
    for (const w of snapshotItems || []) {
      const segs = splitTitleSegs(w.title)
      for (let i = 1; i < segs.length; i++) set.add(segs.slice(0, i).join('/'))
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'zh'))
  })()

  const submitting = phase === 'submitting' || busy === true
  const previewTitle = (() => {
    const prefix = normPath(parentInput)
    const base = basename(pickedPath)
    return prefix !== '' ? prefix + '/' + base : base
  })()
  const typedPath = normPath(parentInput)
  const pathFilter = parentInput.trim().toLocaleLowerCase()
  const visibleFolders = (pathFilter === ''
    ? folderOptions
    : folderOptions.filter(option => option.toLocaleLowerCase().indexOf(pathFilter) !== -1)).slice(0, 60)
  const canCreatePath = typedPath !== '' && folderOptions.indexOf(typedPath) === -1

  /** Escape inside a picker closes that list, never the dialog behind it. */
  const consumeEscape = (event: any, close: () => void) => {
    if (event.key !== 'Escape') return
    event.preventDefault()
    event.stopPropagation()
    close()
  }

  /**
   * Arrow keys are the affordance a native select had: on a trigger/caret
   * they open the list (or step into its first row), and inside a list they
   * walk its rows. Text inputs keep their own caret keys.
   */
  const openListKeys = (event: any, isOpen: boolean, open: () => void) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    if (isOpen) {
      const box = event.currentTarget.closest('.bw-field')
      const row = box ? box.querySelector('button.bw-picker-row:not(:disabled)') : null
      if (row) row.focus()
      return
    }
    open()
  }

  /** Walk the rows of the list that owns the keyboard. */
  const walkListKeys = (event: any) => {
    if (event.target && event.target.tagName === 'INPUT') return
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].indexOf(event.key) === -1) return
    const rows = event.currentTarget.querySelectorAll('button.bw-picker-row:not(:disabled)')
    if (rows.length === 0) return
    event.preventDefault()
    const current = Array.prototype.indexOf.call(rows, event.target)
    const next = event.key === 'Home' ? 0
      : event.key === 'End' ? rows.length - 1
        : current === -1 ? (event.key === 'ArrowDown' ? 0 : rows.length - 1)
          : (current + (event.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length
    rows[next].focus()
  }

  /** One selectable row of either picker; a checked row carries the glyph. */
  const pickerRow = (key: string, label: any, active: boolean, onPick: () => void, glyph?: any) => E('button', {
    key, type: 'button', role: 'option', 'aria-selected': active === true, disabled: submitting,
    className: cls('bw-picker-row', active && 'bw-picker-row-on'),
    onClick: onPick,
  },
    E('span', { className: 'bw-picker-check', 'aria-hidden': true }, active ? icon('IconCheckOutline14', 12) : (glyph || null)),
    E('span', { className: 'bw-picker-row-label' }, label),
  )

  /**
   * A section typed here is only a PENDING pick: it is created together
   * with the workspace on 创建, so cancelling the dialog never leaves an
   * empty section behind.
   */
  const commitNewSection = () => {
    const name = sectionDraft.trim()
    if (name === '') { setSectionError(t('flow.section.empty')); return }
    if (sections.some(group => String(group.name || '').toLocaleLowerCase() === name.toLocaleLowerCase())) {
      setSectionError(t('flow.section.exists'))
      return
    }
    setSectionPick({ name, isNew: true })
    setSectionNewOpen(false)
    setSectionDraft('')
    setSectionError('')
    setSectionOpen(false)
  }

  const confirm = () => {
    if (phase === 'submitting') return
    const prefix = normPath(parentInput)
    const base = basename(pickedPath)
    const fullTitle = prefix !== '' ? prefix + '/' + base : base
    const section = canAssignSection ? sectionPick : null
    setPhase('submitting')
    Promise.resolve()
      .then(() => createWorkspace({ path: pickedPath }))
      .then(async (workspace) => {
        try {
          await renameWorkspace(workspace.workspaceId, fullTitle)
        } catch (renameError) {
          onError(messageOf(renameError))
          onCancel()
          return
        }
        try {
          // New-item auto colour (the "新增项自动配色" preference): the
          // workspace and any folder the path created get a stable swatch, so
          // a fresh row is visible in the tree without opening its dialog.
          if (autoColor && actions && typeof actions.setStyling === 'function') {
            try { actions.setStyling('workspace:' + workspace.workspaceId, { color: autoColorFor('workspace:' + workspace.workspaceId) }) } catch { /* decoration */ }
          }
          if (prefix !== '' && actions && typeof actions.addFolder === 'function') {
            actions.addFolder(prefix)
            if (autoColor && typeof actions.setStyling === 'function') {
              try { actions.setStyling('folder:' + prefix, { color: autoColorFor('folder:' + prefix) }) } catch { /* decoration */ }
            }
          }
          // The section write lands after the host workspace exists; the
          // tree places the row by section id, so this IS the "add to
          // section" the dialog offers.
          if (section) {
            if (section.isNew) {
              const groupId = crypto.randomUUID()
              actions.createWorkspaceGroup(groupId, section.name, workspace.workspaceId)
              actions.setExpanded('workspace-group:' + groupId, true)
            } else {
              actions.assignWorkspaceGroup(workspace.workspaceId, section.id)
              actions.setExpanded('workspace-group:' + section.id, true)
            }
          }
        } catch (assignError) {
          // The workspace exists by now; a failed destination write must
          // surface without pretending the creation itself failed.
          onError(messageOf(assignError))
        }
        onCancel()
      })
      .catch((reason) => {
        onError(messageOf(reason))
        onCancel()
      })
  }

  const body = E('div', { className: 'bw-modal-body' },
    E('div', { className: 'bw-field' },
      t('flow.picked'),
      E('div', { className: 'bw-path-echo' }, pickedPath),
    ),
    canAssignSection ? E('div', {
      className: 'bw-field',
      ref: sectionBoxRef,
      // Escape belongs to the OPEN LIST, wherever the keyboard sits inside
      // this field (trigger, list, inline name input) — the dialog's own
      // Escape must not fire while a list is open.
      onKeyDown: (event: any) => { if (sectionOpen) consumeEscape(event, () => setSectionOpen(false)) },
    },
      t('flow.section'),
      E('div', { className: 'bw-picker' },
        E('button', {
          type: 'button', className: 'bw-picker-trigger', disabled: submitting, ref: sectionTriggerRef,
          'aria-haspopup': 'listbox', 'aria-expanded': sectionOpen,
          onClick: () => {
            setSectionOpen((v: boolean) => !v)
            setSectionNewOpen(false)
            setSectionDraft('')
            setSectionError('')
            setPathOpen(false)
          },
          onKeyDown: (event: any) => openListKeys(event, sectionOpen, () => setSectionOpen(true)),
        },
          E('span', { className: cls('bw-picker-value', sectionPick === null && 'bw-picker-value-muted') },
            sectionPick === null ? t('flow.section.none') : sectionPick.name),
          E('span', { className: 'bw-picker-caret', 'aria-hidden': true }, icon('IconChevronDownOutline14', 12)),
        ),
        sectionOpen ? E(PickerList, {
          anchorRef: sectionTriggerRef, label: t('flow.section'), onKeyDown: walkListKeys,
        },
          pickerRow('section:none', t('flow.section.none'), sectionPick === null,
            () => { setSectionPick(null); setSectionOpen(false) }),
          sections.length > 0
            ? E('div', { key: 'section:heading', className: 'bw-picker-heading' }, t('flow.section.heading'))
            : null,
          sections.map(group => pickerRow('section:' + group.id, group.name,
            sectionPick !== null && sectionPick.id === group.id,
            () => { setSectionPick({ id: group.id, name: group.name }); setSectionOpen(false) })),
          sectionNewOpen
            ? E('div', { key: 'section:new-row', className: 'bw-picker-new' },
              E('input', {
                className: 'bw-input', value: sectionDraft, placeholder: t('flow.section.name'),
                disabled: submitting, autoFocus: true,
                onChange: (event: any) => { setSectionDraft(event.target.value); setSectionError('') },
                onKeyDown: (event: any) => {
                  if (event.key === 'Enter') { event.preventDefault(); event.stopPropagation(); commitNewSection(); return }
                  consumeEscape(event, () => { setSectionNewOpen(false); setSectionDraft(''); setSectionError('') })
                },
              }),
              E('button', {
                type: 'button', className: 'bw-btn bw-btn-primary bw-btn-sm',
                disabled: submitting, onClick: commitNewSection,
              }, t('confirm')),
            )
            : pickerRow('section:new', t('flow.section.new'), sectionPick !== null && sectionPick.isNew === true,
              () => { setSectionNewOpen(true); setSectionDraft('') }, icon('IconPlusOutline14', 12)),
          sectionError !== '' ? E('div', { key: 'section:error', className: 'bw-picker-error' }, sectionError) : null,
        ) : null,
      ),
      E('div', { className: 'bw-hint' }, t('flow.section.hint')),
    ) : null,
    E('div', {
      className: 'bw-field',
      ref: pathBoxRef,
      // Escape belongs to the OPEN LIST, wherever the keyboard sits inside
      // this field; with no list open it stays the dialog's own Escape.
      onKeyDown: (event: any) => { if (pathOpen) consumeEscape(event, () => setPathOpen(false)) },
    },
      t('flow.parent'),
      E('div', { className: 'bw-picker' },
        E('div', { className: 'bw-field-row', ref: pathAnchorRef },
          E('input', {
            className: 'bw-input',
            value: parentInput,
            autoFocus: true,
            placeholder: 'web/frontend',
            disabled: submitting,
            onChange: (event: any) => { setParentInput(event.target.value); setPathOpen(true) },
            // Suggestions open when the field is actually used (typing, a
            // click, or the caret) — an autofocus must not grow the dialog.
            onPointerDown: () => setPathOpen(true),
            onKeyDown: (event: any) => { if (event.key === 'Enter') { event.preventDefault(); confirm() } },
          }),
          E('button', {
            type: 'button', className: 'bw-field-caret', disabled: submitting,
            'aria-label': t('flow.parent'), 'aria-expanded': pathOpen,
            onClick: () => { setPathOpen((v: boolean) => !v); setSectionOpen(false) },
            onKeyDown: (event: any) => openListKeys(event, pathOpen, () => { setPathOpen(true); setSectionOpen(false) }),
          }, icon('IconChevronDownOutline14', 12)),
        ),
        pathOpen ? E(PickerList, {
          anchorRef: pathAnchorRef, label: t('flow.parent'), preferAbove: true, onKeyDown: walkListKeys,
        },
          pickerRow('path:root', t('flow.parent.root'), typedPath === '',
            () => { setParentInput(''); setPathOpen(false) }),
          folderOptions.length > 0
            ? E('div', { key: 'path:heading', className: 'bw-picker-heading' }, t('flow.parent.heading'))
            : null,
          visibleFolders.map(option => pickerRow('path:' + option, option, typedPath === option,
            () => { setParentInput(option); setPathOpen(false) })),
          canCreatePath
            ? pickerRow('path:new', t('flow.parent.new', { path: typedPath }), false,
              () => setPathOpen(false), icon('IconPlusOutline14', 12))
            : null,
          folderOptions.length === 0 && !canCreatePath
            ? E('div', { key: 'path:empty', className: 'bw-picker-empty' }, t('flow.parent.empty'))
            : null,
        ) : null,
      ),
      E('div', { className: 'bw-hint' }, t('flow.parentHint')),
    ),
    E('div', { className: 'bw-preview-line' },
      sectionPick !== null && canAssignSection
        ? t('flow.preview.section', { title: previewTitle, name: sectionPick.name })
        : t('flow.preview', { title: previewTitle }),
    ),
  )
  const footer = E('div', { className: 'bw-modal-actions' },
    E(BTN, { variant: 'outline', onClick: onCancel, disabled: submitting }, t('cancel')),
    E(BTN, { variant: 'primary', onClick: confirm, disabled: submitting }, submitting ? t('flow.creating') : t('create')),
  )
  return E(ui.Modal, { open: true, onClose: () => { if (!submitting) onCancel() }, closeLabel: t('close'), title: t('flow.title'), footer }, body, StyleNode())
}
