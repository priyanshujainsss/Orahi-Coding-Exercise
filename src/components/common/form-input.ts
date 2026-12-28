import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";
import type { InputType } from "../../employeeManagement/models/employee";
@customElement("form-input")
export class FormInput extends LitElement {
  @property({ type: String })
  label: string = "";

  @property({ type: String })
  placeholder: string = "";

  @property({ type: String, reflect: true })
  name: string = "";

  @property({ type: Boolean })
  required = true;

  @property({ type: String })
  type: InputType = "text";

  @property({ type: String })
  value = "";

  @property({ type: Boolean })
  disabled = false;

  @property({ type: String })
  labelClass = "";

  @property({ type: String })
  inputClass = "";

  @property({ type: String })
  error = "";
  handleInput(event: Event) {
    const input = event.target as HTMLInputElement;

    this.value = input.value;
  }

  static styles = css`
    .error-msg {
      color: red;
      font-size: 14px;
      font-weight: bold;
      margin: 0;
    }
  `;
  render() {
    return html`
      <div class="form-group">
        ${this.label
          ? html`
              <label for="input-field" class=${this.labelClass} part="label">
                ${this.label}
                ${this.required ? html`<span style="color:red">*</span>` : ""}
              </label>
            `
          : ""}

        <input
          part="input"
          id="input-field"
          type=${this.type}
          name=${this.name}
          placeholder=${this.placeholder}
          .value=${this.value}
          ?required=${this.required}
          ?disabled=${this.disabled}
          class="${this.inputClass}"
          @input=${this.handleInput}
        />
        ${this.error ? html` <p class="error-msg">${this.error}</p> ` : ""}
      </div>
    `;
  }
}
