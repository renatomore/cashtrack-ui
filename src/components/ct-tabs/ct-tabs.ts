import { LitElement, html, css, nothing } from 'lit';
import type { PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import '../ct-icon';
import './ct-tab-content';
import type { CtTabContent } from './ct-tab-content';

export interface TabItem {
  id: string;
  label: string;
  icon?: string;
  closable?: boolean;
  disabled?: boolean;
}

const booleanTrueConverter = {
  fromAttribute(value: string | null): boolean {
    if (value === null) return false;
    return value.toLowerCase() !== 'false';
  },
  toAttribute(value: boolean): string | null {
    return value ? '' : null;
  },
};

/**
 * A browser-style Tabs component for the CashTrack Design System.
 */
@customElement('ct-tabs')
export class CtTabs extends LitElement {
  private _tabs: TabItem[] = [];

  @property({ type: Array })
  get tabs(): TabItem[] {
    return this._tabs;
  }

  set tabs(val: unknown) {
    const oldVal = this._tabs;
    if (typeof val === 'string') {
      try {
        const parsed = JSON.parse(val);
        this._tabs = Array.isArray(parsed) ? parsed : [];
      } catch {
        this._tabs = [];
      }
    } else if (Array.isArray(val)) {
      this._tabs = val;
    } else {
      this._tabs = [];
    }
    this.requestUpdate('tabs', oldVal);
  }

  @property({ type: String, reflect: true }) activeTab = '';
  @property({ converter: booleanTrueConverter }) showIcons = true;
  @property({ type: Boolean, reflect: true }) showAddButton = false;
  @property({ converter: booleanTrueConverter }) closable = true;
  @property({ type: Boolean, reflect: true }) reorderable = false;
  @property({ type: Boolean, reflect: true }) contentSurface = false;

  @state() private _declarativeTabs: TabItem[] = [];
  @state() private _dragIndex: number | null = null;
  @state() private _dragOverIndex: number | null = null;
  @state() private _dragPosition: 'before' | 'after' | null = null;
  @state() private _activeHasSurface = false;

  static styles = css`
    :host {
      display: block;
      font-family: var(--ct-font-family, 'Montserrat', sans-serif);
      color: var(--ct-text-primary, #FFFFFF);
      box-sizing: border-box;
    }

    .tabs-container {
      display: block;
      box-sizing: border-box;
    }

    .tabs-container.has-surface {
      background: var(--ct-surface, rgba(30, 30, 30, 0.6));
      backdrop-filter: var(--ct-surface-blur, blur(24px));
      -webkit-backdrop-filter: var(--ct-surface-blur, blur(24px));
      border: 1px solid var(--ct-border-color, rgba(255, 255, 255, 0.06));
      border-radius: var(--ct-radius-md, 12px);
      overflow: hidden;
    }

    .tabs-header {
      display: flex;
      align-items: stretch;
      min-height: 42px;
      box-sizing: border-box;
    }

    .tabs-leading {
      flex: 0 0 6px;
      width: 6px;
    }

    .tabs-container.clean-mode .tabs-header {
      border-top: 1px solid var(--ct-border-color, rgba(255, 255, 255, 0.06));
      border-left: 1px solid var(--ct-border-color, rgba(255, 255, 255, 0.06));
      border-right: 1px solid var(--ct-border-color, rgba(255, 255, 255, 0.06));
      border-radius: var(--ct-radius-md, 12px) var(--ct-radius-md, 12px) 0 0;
      overflow: hidden;
    }

    .tabs-list {
      display: flex;
      align-items: stretch;
      gap: 0;
      flex: 0 1 auto;
      min-width: 0;
      overflow-x: auto;
      scrollbar-width: none;
    }

    .tabs-list::-webkit-scrollbar {
      display: none;
    }

    .tabs-trailing {
      flex: 1 0 auto;
      display: flex;
      align-items: center;
      padding: 4px 6px 0 6px;
      box-sizing: border-box;
    }

    .tab-slot {
      position: relative;
      display: flex;
      align-items: flex-end;
      flex: 0 1 200px;
      width: 200px;
      min-width: 96px;
      max-width: 220px;
      height: 42px;
      padding-top: 6px;
      box-sizing: border-box;
      overflow: hidden;
    }

    .tab-slot:not(.active):not(:last-child)::after {
      content: '';
      position: absolute;
      right: 0;
      top: 14px;
      height: 16px;
      width: 1px;
      background: var(--ct-border-color, rgba(255, 255, 255, 0.08));
      pointer-events: none;
      transition: opacity 0.15s ease;
    }

    .tab-slot:hover::after,
    .tab-slot:has(+ .tab-slot.active)::after {
      opacity: 0;
    }

    .tab {
      position: relative;
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      height: 36px;
      padding: 0 12px;
      border-radius: 8px 8px 0 0;
      cursor: pointer;
      user-select: none;
      box-sizing: border-box;
      color: var(--ct-text-secondary, #8D9B9D);
      font-size: var(--ct-text-sm, 14px);
      font-weight: 500;
      transition: background 0.15s ease, color 0.15s ease, opacity 0.15s ease;
    }

    /* Surface mode tab & trailing strip states */
    .tabs-container.has-surface .tabs-leading,
    .tabs-container.has-surface .tab-slot:not(.active),
    .tabs-container.has-surface .tabs-trailing {
      background: rgba(0, 0, 0, 0.26);
      background: light-dark(rgba(0, 0, 0, 0.045), rgba(0, 0, 0, 0.28));
      box-shadow: inset 0 -1px 0 var(--ct-border-color, rgba(255, 255, 255, 0.08));
    }

    .tabs-container.has-surface .tab:hover:not(.active):not(.disabled) {
      background: rgba(255, 255, 255, 0.04);
      background: light-dark(rgba(0, 0, 0, 0.03), rgba(255, 255, 255, 0.04));
      color: var(--ct-text-primary, #FFFFFF);
    }

    .tabs-container.has-surface .tab.active {
      background: transparent;
      color: var(--ct-text-primary, #FFFFFF);
      font-weight: 600;
      border-top: 2px solid var(--ct-color-primary, #9c8555);
      border-left: 1px solid var(--ct-border-color, rgba(255, 255, 255, 0.08));
      border-right: 1px solid var(--ct-border-color, rgba(255, 255, 255, 0.08));
      border-bottom: none;
      box-shadow: 0 0 0 24px rgba(0, 0, 0, 0.26);
      box-shadow: 0 0 0 24px light-dark(rgba(0, 0, 0, 0.045), rgba(0, 0, 0, 0.28));
    }

    /* Clean mode tab & trailing strip states */
    .tabs-container.clean-mode .tabs-leading,
    .tabs-container.clean-mode .tab-slot:not(.active),
    .tabs-container.clean-mode .tabs-trailing {
      background: var(--ct-surface, rgba(30, 30, 30, 0.6));
      backdrop-filter: var(--ct-surface-blur, blur(24px));
      -webkit-backdrop-filter: var(--ct-surface-blur, blur(24px));
      box-shadow: inset 0 -1px 0 var(--ct-border-color, rgba(255, 255, 255, 0.08));
    }

    .tabs-container.clean-mode .tab:hover:not(.active):not(.disabled) {
      color: var(--ct-text-primary, #FFFFFF);
      background: var(--ct-overlay-hover, rgba(255, 255, 255, 0.05));
    }

    .tabs-container.clean-mode .tab.active {
      background: var(--ct-background, #121212);
      color: var(--ct-text-primary, #FFFFFF);
      font-weight: 600;
      border-top: 2px solid var(--ct-color-primary, #9c8555);
      border-left: 1px solid var(--ct-border-color, rgba(255, 255, 255, 0.08));
      border-right: 1px solid var(--ct-border-color, rgba(255, 255, 255, 0.08));
      border-bottom: none;
      box-shadow: 0 0 0 24px var(--ct-surface, rgba(30, 30, 30, 0.6));
    }

    .tab.active .tab-icon {
      color: var(--ct-color-primary, #9c8555);
    }

    .tab.disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .tab:focus-visible {
      outline: 2px solid var(--ct-color-primary, #9c8555);
      outline-offset: -2px;
    }

    .tab.dragging {
      opacity: 0.5;
    }

    .tab.drag-over-before::before,
    .tab.drag-over-after::before {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      width: 2px;
      background: var(--ct-color-primary, #9c8555);
      pointer-events: none;
      z-index: 2;
    }

    .tab.drag-over-before::before {
      left: 0;
    }

    .tab.drag-over-after::before {
      right: 0;
    }

    .tab-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 16px;
      width: 16px;
      height: 16px;
    }

    .tab-icon svg {
      width: 16px;
      height: 16px;
    }

    .tab-favicon {
      width: 16px;
      height: 16px;
      flex: 0 0 16px;
      border-radius: 3px;
      object-fit: contain;
    }

    .tab-label {
      flex: 1 1 auto;
      min-width: 0;
      white-space: nowrap;
      overflow: hidden;
      -webkit-mask-image: linear-gradient(to right, #000 82%, transparent 100%);
      mask-image: linear-gradient(to right, #000 82%, transparent 100%);
    }

    .close-btn {
      flex: 0 0 auto;
      width: 20px;
      height: 20px;
      padding: 0;
      border: none;
      border-radius: 4px;
      background: transparent;
      color: inherit;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      opacity: 0;
      transition: opacity 0.15s ease, background 0.15s ease;
    }

    .tab.active .close-btn,
    .tab:hover .close-btn,
    .close-btn:focus-visible {
      opacity: 0.85;
    }

    .close-btn:hover {
      opacity: 1 !important;
      background: var(--ct-overlay-active, rgba(255, 255, 255, 0.12));
    }

    .close-btn:focus-visible {
      outline: 1px solid currentColor;
    }

    .add-btn {
      flex: 0 0 auto;
      width: 28px;
      height: 28px;
      padding: 0;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--ct-text-secondary, #8D9B9D);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 0.15s ease, color 0.15s ease;
    }

    .add-btn:hover {
      background: var(--ct-overlay-active, rgba(255, 255, 255, 0.1));
      color: var(--ct-text-primary, #FFFFFF);
    }

    .add-btn:focus-visible {
      outline: 2px solid var(--ct-color-primary, #9c8555);
      outline-offset: 1px;
    }

    .tabs-panels {
      display: block;
    }
  `;

  private get _resolvedTabs(): TabItem[] {
    return this._tabs.length > 0 ? this._tabs : this._declarativeTabs;
  }

  private get _effectiveActiveTab(): string {
    const resolved = this._resolvedTabs;
    if (resolved.length === 0) return '';
    if (this.activeTab && resolved.some((t) => t.id === this.activeTab)) {
      return this.activeTab;
    }
    const firstEnabled = resolved.find((t) => !t.disabled);
    return firstEnabled ? firstEnabled.id : resolved[0].id;
  }

  protected override willUpdate(_changedProperties: PropertyValues): void {
    this._syncStateFromPanels();
  }

  protected override updated(_changedProperties: PropertyValues): void {
    this._syncPanelAttributes();
  }

  private _getPanelChildren(): CtTabContent[] {
    return Array.from(this.children).filter(
      (el): el is CtTabContent => el.tagName.toLowerCase() === 'ct-tab-content'
    );
  }

  private _syncStateFromPanels(): void {
    const panels = this._getPanelChildren();

    if (this._tabs.length === 0) {
      const inferred: TabItem[] = panels
        .filter((p) => p.tabId)
        .map((p) => ({
          id: p.tabId,
          label: p.label || p.tabId,
          icon: p.icon || undefined,
          closable: p.closable,
          disabled: p.disabled,
        }));

      if (JSON.stringify(inferred) !== JSON.stringify(this._declarativeTabs)) {
        this._declarativeTabs = inferred;
      }
    }

    const effectiveId = this._effectiveActiveTab;
    if (!this.activeTab && effectiveId) {
      this.activeTab = effectiveId;
    }

    const activePanel = panels.find((p) => p.tabId === effectiveId);
    const activeHasSurface = Boolean(
      activePanel && (activePanel.surface || this.contentSurface)
    );
    if (this._activeHasSurface !== activeHasSurface) {
      this._activeHasSurface = activeHasSurface;
    }
  }

  private _syncPanelAttributes(): void {
    const panels = this._getPanelChildren();
    const effectiveId = this._effectiveActiveTab;

    for (const panel of panels) {
      panel.attached = true;
      panel.inheritedSurface = this.contentSurface;
      panel.active = panel.tabId === effectiveId;
      if (!panel.id && panel.tabId) {
        panel.id = `ct-tabpanel-${panel.tabId}`;
      }
    }
  }

  private _handleSlotChange(): void {
    this._syncStateFromPanels();
    this._syncPanelAttributes();
  }

  private _isTabClosable(tab: TabItem): boolean {
    return tab.closable !== undefined ? tab.closable : this.closable;
  }

  private _selectTab(tab: TabItem): void {
    if (tab.disabled) return;
    this.activeTab = tab.id;
    this.dispatchEvent(
      new CustomEvent('ct-tab-change', {
        detail: { id: tab.id, tab },
        bubbles: true,
        composed: true,
      })
    );
  }

  private _closeTab(tab: TabItem, e?: Event): void {
    e?.stopPropagation();
    if (!this._isTabClosable(tab)) return;
    this.dispatchEvent(
      new CustomEvent('ct-tab-close', {
        detail: { id: tab.id, tab },
        bubbles: true,
        composed: true,
      })
    );
  }

  private _handleAuxClick(tab: TabItem, e: MouseEvent): void {
    if (e.button === 1 && this._isTabClosable(tab)) {
      e.preventDefault();
      this._closeTab(tab, e);
    }
  }

  private _handleAddClick(): void {
    this.dispatchEvent(
      new CustomEvent('ct-tab-add', {
        detail: {},
        bubbles: true,
        composed: true,
      })
    );
  }

  private _handleKeyDown(e: KeyboardEvent, tab: TabItem): void {
    const resolved = this._resolvedTabs;
    const enabledTabs = resolved.filter((t) => !t.disabled);
    if (enabledTabs.length === 0) return;

    const currentEnabledIdx = enabledTabs.findIndex((t) => t.id === tab.id);
    let targetTab: TabItem | undefined;

    switch (e.key) {
      case 'ArrowRight': {
        e.preventDefault();
        const nextIdx = (currentEnabledIdx + 1) % enabledTabs.length;
        targetTab = enabledTabs[nextIdx];
        break;
      }
      case 'ArrowLeft': {
        e.preventDefault();
        const prevIdx = (currentEnabledIdx - 1 + enabledTabs.length) % enabledTabs.length;
        targetTab = enabledTabs[prevIdx];
        break;
      }
      case 'Home': {
        e.preventDefault();
        targetTab = enabledTabs[0];
        break;
      }
      case 'End': {
        e.preventDefault();
        targetTab = enabledTabs[enabledTabs.length - 1];
        break;
      }
      case 'Enter':
      case ' ': {
        e.preventDefault();
        this._selectTab(tab);
        return;
      }
      default:
        return;
    }

    if (targetTab) {
      this._selectTab(targetTab);
      const targetIndex = resolved.findIndex((t) => t.id === targetTab!.id);
      this.updateComplete.then(() => {
        const tabEls = this.shadowRoot?.querySelectorAll<HTMLElement>('.tab');
        const el = tabEls?.[targetIndex];
        el?.focus();
        el?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
      });
    }
  }

  private _handleDragStart(e: DragEvent, index: number, tab: TabItem): void {
    if (!this.reorderable || tab.disabled) {
      e.preventDefault();
      return;
    }
    this._dragIndex = index;
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', tab.id);
    }
  }

  private _handleDragOver(e: DragEvent, index: number): void {
    if (!this.reorderable || this._dragIndex === null) return;
    e.preventDefault();

    if (index === this._dragIndex) {
      this._dragOverIndex = null;
      this._dragPosition = null;
      return;
    }

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const isAfter =
      rect.width > 0
        ? e.clientX - rect.left > rect.width / 2
        : index > this._dragIndex;

    this._dragOverIndex = index;
    this._dragPosition = isAfter ? 'after' : 'before';
  }

  private _handleDrop(e: DragEvent, index: number): void {
    if (!this.reorderable || this._dragIndex === null) return;
    e.preventDefault();

    const fromIndex = this._dragIndex;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const isAfter =
      rect.width > 0
        ? e.clientX - rect.left > rect.width / 2
        : index > fromIndex;

    const rawTarget = isAfter ? index + 1 : index;
    const newIndex = fromIndex < rawTarget ? rawTarget - 1 : rawTarget;

    this._dragIndex = null;
    this._dragOverIndex = null;
    this._dragPosition = null;

    if (newIndex === fromIndex) return;

    const sourceList = [...this._resolvedTabs];
    if (
      fromIndex < 0 ||
      fromIndex >= sourceList.length ||
      newIndex < 0 ||
      newIndex >= sourceList.length
    ) {
      return;
    }

    const [moved] = sourceList.splice(fromIndex, 1);
    sourceList.splice(newIndex, 0, moved);

    if (this._tabs.length > 0) {
      this._tabs = sourceList;
      this.requestUpdate('tabs');
    } else {
      this._declarativeTabs = sourceList;
    }

    this.dispatchEvent(
      new CustomEvent('ct-tab-reorder', {
        detail: { fromIndex, toIndex: newIndex, tabs: sourceList },
        bubbles: true,
        composed: true,
      })
    );
  }

  private _handleDragEnd(): void {
    this._dragIndex = null;
    this._dragOverIndex = null;
    this._dragPosition = null;
  }

  private _renderTabIcon(tab: TabItem) {
    if (!this.showIcons || !tab.icon) return nothing;

    const icon = tab.icon.trim();
    if (
      icon.startsWith('http://') ||
      icon.startsWith('https://') ||
      icon.startsWith('/') ||
      icon.startsWith('./') ||
      icon.startsWith('data:')
    ) {
      return html`<img class="tab-favicon" src=${icon} alt="" part="tab-icon" />`;
    }

    if (icon.startsWith('<svg')) {
      return html`<span class="tab-icon" .innerHTML=${icon} part="tab-icon"></span>`;
    }

    return html`
      <ct-icon
        class="tab-icon"
        name=${icon}
        size="16px"
        color="currentColor"
        part="tab-icon"
      ></ct-icon>
    `;
  }

  render() {
    const resolvedTabs = this._resolvedTabs;
    const effectiveActive = this._effectiveActiveTab;

    return html`
      <div
        class="tabs-container ${this._activeHasSurface ? 'has-surface' : 'clean-mode'}"
        part="base"
      >
        <div
          class="tabs-header ${this._activeHasSurface ? 'attached-surface' : ''}"
          part="header"
        >
          <div class="tabs-leading"></div>
          <div class="tabs-list" role="tablist" part="tablist">
            ${resolvedTabs.map((tab, index) => {
              const isActive = tab.id === effectiveActive;
              const isClosable = this._isTabClosable(tab);
              const isDragging = this._dragIndex === index;
              const isDragBefore =
                this._dragOverIndex === index && this._dragPosition === 'before';
              const isDragAfter =
                this._dragOverIndex === index && this._dragPosition === 'after';

              const tabClasses = [
                'tab',
                isActive ? 'active' : '',
                tab.disabled ? 'disabled' : '',
                isDragging ? 'dragging' : '',
                isDragBefore ? 'drag-over-before' : '',
                isDragAfter ? 'drag-over-after' : '',
              ]
                .filter(Boolean)
                .join(' ');

              return html`
                <div class="tab-slot ${isActive ? 'active' : ''}">
                  <div
                    class=${tabClasses}
                    role="tab"
                    part="tab ${isActive ? 'tab-active' : ''}"
                    aria-selected=${isActive ? 'true' : 'false'}
                    aria-disabled=${tab.disabled ? 'true' : 'false'}
                    aria-controls="ct-tabpanel-${tab.id}"
                    tabindex=${isActive && !tab.disabled ? '0' : '-1'}
                    title=${tab.label}
                    draggable=${this.reorderable && !tab.disabled ? 'true' : 'false'}
                    @click=${() => this._selectTab(tab)}
                    @auxclick=${(e: MouseEvent) => this._handleAuxClick(tab, e)}
                    @keydown=${(e: KeyboardEvent) => this._handleKeyDown(e, tab)}
                    @dragstart=${(e: DragEvent) => this._handleDragStart(e, index, tab)}
                    @dragover=${(e: DragEvent) => this._handleDragOver(e, index)}
                    @drop=${(e: DragEvent) => this._handleDrop(e, index)}
                    @dragend=${this._handleDragEnd}
                  >
                    ${this._renderTabIcon(tab)}
                    <span class="tab-label">${tab.label}</span>
                    ${isClosable
                      ? html`
                          <button
                            type="button"
                            class="close-btn"
                            part="close-button"
                            aria-label="Close ${tab.label}"
                            @click=${(e: Event) => this._closeTab(tab, e)}
                          >
                            <ct-icon name="close" size="14px" color="currentColor"></ct-icon>
                          </button>
                        `
                      : nothing}
                  </div>
                </div>
              `;
            })}
          </div>

          <div class="tabs-trailing" part="trailing">
            ${this.showAddButton
              ? html`
                  <button
                    type="button"
                    class="add-btn"
                    part="add-button"
                    aria-label="New tab"
                    @click=${this._handleAddClick}
                  >
                    <ct-icon name="add" size="18px" color="currentColor"></ct-icon>
                  </button>
                `
              : nothing}
          </div>
        </div>

        <div class="tabs-panels" part="panels">
          <slot @slotchange=${this._handleSlotChange}></slot>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ct-tabs': CtTabs;
  }
}
