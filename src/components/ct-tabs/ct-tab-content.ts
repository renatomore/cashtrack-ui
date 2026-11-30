import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

/**
 * Container component for individual tab panel content in CashTrack Design System.
 */
@customElement('ct-tab-content')
export class CtTabContent extends LitElement {
  @property({ type: String, reflect: true }) tabId = '';
  @property({ type: Boolean, reflect: true }) active = false;
  @property({ type: Boolean, reflect: true }) surface = false;
  @property({ type: Boolean, reflect: true, attribute: 'inherited-surface' }) inheritedSurface = false;
  @property({ type: Boolean, reflect: true }) attached = false;

  // Optional declarative metadata for usage without .tabs array
  @property({ type: String }) label = '';
  @property({ type: String }) icon = '';
  @property({ type: Boolean }) disabled = false;
  @property({
    attribute: 'closable',
    converter: {
      fromAttribute: (v: string | null) => (v === null ? undefined : v.toLowerCase() !== 'false'),
    },
  })
  closable?: boolean;

  static styles = css`
    :host {
      display: block;
      font-family: var(--ct-font-family, 'Montserrat', sans-serif);
      color: var(--ct-text-primary, #FFFFFF);
      box-sizing: border-box;
    }

    :host(:not([active])) {
      display: none;
    }

    .panel {
      box-sizing: border-box;
      animation: ct-tab-fade-in 0.15s ease;
    }

    .panel.clean {
      background: transparent;
      border: none;
      padding: var(--ct-spacing-4, 16px) 0;
    }

    .panel.surface {
      background: var(--ct-surface, rgba(30, 30, 30, 0.6));
      backdrop-filter: var(--ct-surface-blur, blur(24px));
      -webkit-backdrop-filter: var(--ct-surface-blur, blur(24px));
      border: 1px solid var(--ct-border-color, rgba(255, 255, 255, 0.06));
      border-radius: var(--ct-radius-md, 12px);
      padding: var(--ct-spacing-6, 24px);
    }

    .panel.surface.attached {
      background: transparent;
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      border: none;
      border-radius: 0;
    }

    @keyframes ct-tab-fade-in {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
  `;

  render() {
    const isSurface = this.surface || this.inheritedSurface;
    const classes = [
      'panel',
      isSurface ? 'surface' : 'clean',
      this.attached ? 'attached' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <div class=${classes} part="panel" role="tabpanel">
        <slot></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ct-tab-content': CtTabContent;
  }
}
