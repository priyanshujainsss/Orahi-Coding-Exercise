import { html, LitElement, css } from "lit";
import { customElement, eventOptions, property } from "lit/decorators.js";

@customElement("custom-button")
export class Button extends LitElement {
 
  @property({ type: String })
  variant: string = "";

  static styles = css`
    .edit {
      background: #007bff;
      color: white;
      border: none;
      padding: 6px 12px;
      cursor: pointer;
      border-radius: 5px;
      width: auto;
    }

    .delete {
      background: #dc3545;
      color: white;
      border: none;
      padding: 6px 12px;
      cursor: pointer;
      border-radius: 5px;
      width: auto;
    }
  `;
  handleClick(event: MouseEvent) {
    this.dispatchEvent(
      new CustomEvent("handle-click", {
        detail: event,
        bubbles: true,
        composed: true,
      }),
    );
  }
  render() {
    return html`
      <button type="button" class=${this.variant} @click=${this.handleClick}>
        <slot></slot>
      </button>
    `;
  }
}
