import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("delete-confirmation")
export class DeleteConfimartion extends LitElement {
  @property({ type: Boolean })
  open = false;

  @property({ type: String })
  employeeName = "";

  static styles = css`
    .overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 9999;
    }

    .modal {
      background: white;
      padding: 25px;
      width: 350px;
      border-radius: 10px;
      box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
    }

    h2 {
      margin-top: 0;
    }

    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 20px;
    }

    button {
      padding: 10px 15px;
      border: none;
      border-radius: 5px;
      cursor: pointer;
    }

    .cancel {
      background: #ddd;
    }

    .delete {
      background: #dc2626;
      color: white;
    }
  `;

  private cancelDelete() {
    this.dispatchEvent(
      new CustomEvent("cancel-delete", {
        bubbles: true,
        composed: true,
      }),
    );
  }
  private confirmDelete() {
    this.dispatchEvent(
      new CustomEvent("confirm-delete", {
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    if (!this.open) return html``;
    return html`
      <div class="overlay">
        <div class="modal">
          <h2>Delete Employee?</h2>

          <p>
            Are you sure you want to delete
            <strong>${this.employeeName}</strong>?
          </p>

          <p>This action cannot be undone.</p>

          <div class="actions">
            <button class="cancel" @click=${this.cancelDelete}>Cancel</button>

            <button class="delete" @click=${this.confirmDelete}>
              Yes, Delete
            </button>
          </div>
        </div>
      </div>
    `;
  }
}
