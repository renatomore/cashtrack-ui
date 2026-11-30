import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components';
import './index';
import '../ct-card';
import '../ct-typography';
import type { TabItem } from './ct-tabs';

const defaultTabs: TabItem[] = [
  { id: 'tab-1', label: 'cashtrack-ui', icon: 'bolt' },
  { id: 'tab-2', label: 'ID do cliente para Aplicativo Web', icon: 'shield' },
  { id: 'tab-3', label: 'YouTube', icon: 'play_circle' },
  { id: 'tab-4', label: 'cashtrack – Deployments', icon: 'rocket_launch' },
];

const meta: Meta = {
  title: 'Components/CtTabs',
  component: 'ct-tabs',
  argTypes: {
    showIcons: { control: 'boolean' },
    showAddButton: { control: 'boolean' },
    closable: { control: 'boolean' },
    reorderable: { control: 'boolean' },
    contentSurface: { control: 'boolean' },
    activeTab: { control: 'text' },
  },
  render: (args) => html`
    <ct-tabs
      .tabs=${args.tabs ?? defaultTabs}
      activeTab=${args.activeTab ?? 'tab-1'}
      .showIcons=${args.showIcons ?? true}
      ?showAddButton=${args.showAddButton ?? true}
      .closable=${args.closable ?? true}
      ?reorderable=${args.reorderable ?? true}
      ?contentSurface=${args.contentSurface ?? true}
    >
      ${(args.tabs ?? defaultTabs).map(
        (tab: TabItem) => html`
          <ct-tab-content tabId=${tab.id}>
            <ct-typography variant="xl" class="mb-2">${tab.label}</ct-typography>
            <p style="margin: 0; color: var(--ct-text-secondary);">
              Conteúdo exibido dentro do componente <code>&lt;ct-tab-content&gt;</code> para a aba <strong>${tab.id}</strong>.
            </p>
          </ct-tab-content>
        `
      )}
    </ct-tabs>
  `,
};

export default meta;
type Story = StoryObj;

export const BrowserStyleInteractive: Story = {
  args: {
    showIcons: true,
    showAddButton: true,
    closable: true,
    reorderable: true,
    contentSurface: true,
    activeTab: 'tab-1',
  },
};

export const CleanContent: Story = {
  args: {
    showIcons: true,
    showAddButton: true,
    closable: true,
    reorderable: false,
    contentSurface: false,
    activeTab: 'tab-1',
  },
  render: (args) => html`
    <ct-tabs
      .tabs=${defaultTabs}
      activeTab=${args.activeTab}
      .showIcons=${args.showIcons}
      ?showAddButton=${args.showAddButton}
      .closable=${args.closable}
      ?reorderable=${args.reorderable}
      ?contentSurface=${args.contentSurface}
    >
      ${defaultTabs.map(
        (tab) => html`
          <ct-tab-content tabId=${tab.id}>
            <ct-card glass>
              <ct-typography variant="xl" class="mb-2">${tab.label}</ct-typography>
              <p style="margin: 0; color: var(--ct-text-secondary);">
                Exemplo usando <code>&lt;ct-tab-content&gt;</code> limpo/transparente com um <code>&lt;ct-card&gt;</code> interno.
              </p>
            </ct-card>
          </ct-tab-content>
        `
      )}
    </ct-tabs>
  `,
};

export const WithoutIcons: Story = {
  args: {
    showIcons: false,
    showAddButton: true,
    closable: true,
    reorderable: true,
    contentSurface: true,
    activeTab: 'tab-1',
  },
};

export const WithoutAddButton: Story = {
  args: {
    showIcons: true,
    showAddButton: false,
    closable: false,
    reorderable: false,
    contentSurface: true,
    activeTab: 'tab-1',
  },
};

const manyTabs: TabItem[] = Array.from({ length: 12 }, (_, i) => ({
  id: `overflow-${i + 1}`,
  label: `Aba de Navegador Número ${i + 1} - Título Longo`,
  icon: i % 2 === 0 ? 'tab' : 'public',
}));

export const ManyTabsOverflow: Story = {
  args: {
    tabs: manyTabs,
    showIcons: true,
    showAddButton: true,
    closable: true,
    reorderable: true,
    contentSurface: true,
    activeTab: 'overflow-1',
  },
};
