import { describe, it, expect } from 'vitest';
import { fixture, html } from '@open-wc/testing';
import './index';
import type { CtTabs, TabItem, CtTabContent } from './index';

describe('ct-tabs & ct-tab-content', () => {
  const sampleTabs: TabItem[] = [
    { id: 'tab-1', label: 'cashtrack-ui', icon: 'bolt' },
    { id: 'tab-2', label: 'Configurações', icon: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6"/></svg>' },
    { id: 'tab-3', label: 'Deployments', icon: 'https://example.com/favicon.ico' },
  ];

  it('renders tabs from .tabs array and activates matching ct-tab-content', async () => {
    const el = await fixture<CtTabs>(html`
      <ct-tabs .tabs=${sampleTabs} activeTab="tab-2">
        <ct-tab-content tabId="tab-1">Painel 1</ct-tab-content>
        <ct-tab-content tabId="tab-2">Painel 2</ct-tab-content>
        <ct-tab-content tabId="tab-3">Painel 3</ct-tab-content>
      </ct-tabs>
    `);

    const tabEls = el.shadowRoot!.querySelectorAll('.tab');
    expect(tabEls.length).toBe(3);
    expect(tabEls[1].classList.contains('active')).toBe(true);

    const panels = el.querySelectorAll<CtTabContent>('ct-tab-content');
    expect(panels[0].active).toBe(false);
    expect(panels[1].active).toBe(true);
    expect(panels[2].active).toBe(false);
  });

  it('infers declarative tabs from ct-tab-content children and parses JSON string tabs', async () => {
    const declarativeEl = await fixture<CtTabs>(html`
      <ct-tabs>
        <ct-tab-content tabId="a" label="Primeira" icon="home">Conteúdo A</ct-tab-content>
        <ct-tab-content tabId="b" label="Segunda">Conteúdo B</ct-tab-content>
      </ct-tabs>
    `);

    await declarativeEl.updateComplete;
    const decTabs = declarativeEl.shadowRoot!.querySelectorAll('.tab');
    expect(decTabs.length).toBe(2);
    expect(declarativeEl.activeTab).toBe('a');

    const jsonEl = await fixture<CtTabs>(html`
      <ct-tabs tabs='[{"id":"x","label":"Via JSON"}]'></ct-tabs>
    `);
    expect(jsonEl.tabs.length).toBe(1);
    expect(jsonEl.shadowRoot!.querySelectorAll('.tab').length).toBe(1);
  });

  it('emits ct-tab-change on tab click and ignores disabled tabs', async () => {
    const tabsWithDisabled: TabItem[] = [
      { id: 't1', label: 'Tab 1' },
      { id: 't2', label: 'Tab 2', disabled: true },
      { id: 't3', label: 'Tab 3' },
    ];
    const el = await fixture<CtTabs>(html`
      <ct-tabs .tabs=${tabsWithDisabled} activeTab="t1">
        <ct-tab-content tabId="t1">1</ct-tab-content>
        <ct-tab-content tabId="t2">2</ct-tab-content>
        <ct-tab-content tabId="t3">3</ct-tab-content>
      </ct-tabs>
    `);

    let changedId = '';
    el.addEventListener('ct-tab-change', (e: Event) => {
      changedId = (e as CustomEvent).detail.id;
    });

    const tabEls = el.shadowRoot!.querySelectorAll<HTMLElement>('.tab');
    tabEls[1].click();
    await el.updateComplete;
    expect(changedId).toBe('');
    expect(el.activeTab).toBe('t1');

    tabEls[2].click();
    await el.updateComplete;
    expect(changedId).toBe('t3');
    expect(el.activeTab).toBe('t3');
    expect(el.querySelectorAll<CtTabContent>('ct-tab-content')[2].active).toBe(true);
  });

  it('shows and hides icons via showIcons property and attribute', async () => {
    const el = await fixture<CtTabs>(html`
      <ct-tabs .tabs=${sampleTabs} .showIcons=${true}></ct-tabs>
    `);
    expect(el.shadowRoot!.querySelectorAll('.tab-icon, .tab-favicon').length).toBe(3);

    el.showIcons = false;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll('.tab-icon, .tab-favicon').length).toBe(0);

    const attrOffEl = await fixture<CtTabs>(html`
      <ct-tabs .tabs=${sampleTabs} showIcons="false"></ct-tabs>
    `);
    expect(attrOffEl.shadowRoot!.querySelectorAll('.tab-icon, .tab-favicon').length).toBe(0);
  });

  it('shows/hides new tab (+) button via showAddButton and emits ct-tab-add', async () => {
    const el = await fixture<CtTabs>(html`
      <ct-tabs .tabs=${sampleTabs}></ct-tabs>
    `);
    expect(el.shadowRoot!.querySelector('.add-btn')).toBeNull();

    el.showAddButton = true;
    await el.updateComplete;
    const addBtn = el.shadowRoot!.querySelector<HTMLButtonElement>('.add-btn');
    expect(addBtn).not.toBeNull();

    let addedCount = 0;
    el.addEventListener('ct-tab-add', () => {
      addedCount++;
    });
    addBtn!.click();
    expect(addedCount).toBe(1);
  });

  it('respects closable global/per-tab flags and emits ct-tab-close on close click and middle-click without changing activeTab', async () => {
    const mixedClosable: TabItem[] = [
      { id: 'pinned', label: 'Fixa', closable: false },
      { id: 'normal', label: 'Normal' },
    ];
    const el = await fixture<CtTabs>(html`
      <ct-tabs .tabs=${mixedClosable} activeTab="pinned" .closable=${true}></ct-tabs>
    `);

    const tabEls = el.shadowRoot!.querySelectorAll<HTMLElement>('.tab');
    expect(tabEls[0].querySelector('.close-btn')).toBeNull();
    expect(tabEls[1].querySelector('.close-btn')).not.toBeNull();

    const closedIds: string[] = [];
    el.addEventListener('ct-tab-close', (e: Event) => {
      closedIds.push((e as CustomEvent).detail.id);
    });

    const closeBtn = tabEls[1].querySelector<HTMLButtonElement>('.close-btn')!;
    closeBtn.click();
    await el.updateComplete;
    expect(closedIds).toEqual(['normal']);
    expect(el.activeTab).toBe('pinned');

    tabEls[1].dispatchEvent(new MouseEvent('auxclick', { button: 1, bubbles: true }));
    expect(closedIds).toEqual(['normal', 'normal']);

    el.closable = false;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll('.close-btn').length).toBe(0);
  });

  it('supports clean (transparent) vs surface (glass background) content styles', async () => {
    const el = await fixture<CtTabs>(html`
      <ct-tabs .tabs=${sampleTabs} activeTab="tab-1">
        <ct-tab-content tabId="tab-1">Clean Panel</ct-tab-content>
        <ct-tab-content tabId="tab-2" surface>Surface Panel</ct-tab-content>
      </ct-tabs>
    `);

    const panels = el.querySelectorAll<CtTabContent>('ct-tab-content');
    expect(panels[0].shadowRoot!.querySelector('.panel')!.classList.contains('clean')).toBe(true);
    expect(panels[1].shadowRoot!.querySelector('.panel')!.classList.contains('surface')).toBe(true);
    expect(el.shadowRoot!.querySelector('.tabs-header')!.classList.contains('attached-surface')).toBe(false);

    el.contentSurface = true;
    await el.updateComplete;
    await panels[0].updateComplete;
    expect(panels[0].shadowRoot!.querySelector('.panel')!.classList.contains('surface')).toBe(true);
    expect(panels[0].shadowRoot!.querySelector('.panel')!.classList.contains('attached')).toBe(true);
    expect(el.shadowRoot!.querySelector('.tabs-header')!.classList.contains('attached-surface')).toBe(true);
  });

  it('supports drag-and-drop reordering only when reorderable is enabled', async () => {
    const el = await fixture<CtTabs>(html`
      <ct-tabs .tabs=${[...sampleTabs]} activeTab="tab-1"></ct-tabs>
    `);

    let reorderedDetail: { fromIndex: number; toIndex: number; tabs: TabItem[] } | null = null;
    el.addEventListener('ct-tab-reorder', (e: Event) => {
      reorderedDetail = (e as CustomEvent).detail;
    });

    let tabEls = el.shadowRoot!.querySelectorAll<HTMLElement>('.tab');
    expect(tabEls[0].getAttribute('draggable')).toBe('false');

    // Attempt drag while reorderable is false
    tabEls[0].dispatchEvent(new Event('dragstart', { bubbles: true }));
    tabEls[2].dispatchEvent(new MouseEvent('dragover', { bubbles: true }));
    tabEls[2].dispatchEvent(new Event('drop', { bubbles: true }));
    expect(reorderedDetail).toBeNull();

    // Enable reorderable
    el.reorderable = true;
    await el.updateComplete;
    tabEls = el.shadowRoot!.querySelectorAll<HTMLElement>('.tab');
    expect(tabEls[0].getAttribute('draggable')).toBe('true');

    tabEls[0].dispatchEvent(new Event('dragstart', { bubbles: true }));
    tabEls[2].dispatchEvent(new MouseEvent('dragover', { bubbles: true }));
    tabEls[2].dispatchEvent(new Event('drop', { bubbles: true }));
    await el.updateComplete;

    expect(reorderedDetail).not.toBeNull();
    expect(reorderedDetail!.fromIndex).toBe(0);
    expect(reorderedDetail!.toIndex).toBe(2);
    expect(reorderedDetail!.tabs.map((t) => t.id)).toEqual(['tab-2', 'tab-3', 'tab-1']);
  });

  it('navigates between tabs using ArrowRight and ArrowLeft keys', async () => {
    const el = await fixture<CtTabs>(html`
      <ct-tabs .tabs=${sampleTabs} activeTab="tab-1"></ct-tabs>
    `);

    const tabEls = el.shadowRoot!.querySelectorAll<HTMLElement>('.tab');
    tabEls[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await el.updateComplete;
    expect(el.activeTab).toBe('tab-2');

    tabEls[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    await el.updateComplete;
    expect(el.activeTab).toBe('tab-1');
  });
});
