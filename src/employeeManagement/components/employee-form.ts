import { css, html, LitElement } from "lit";
import type { Employee } from "../models/employee";
import { customElement, property } from "lit/decorators.js";

@customElement("employee-form")
export class EmployeeForm extends LitElement {
  @property({ type: Number })
  editIndex: number | null = null;

  @property({ type: Object })
  selectedEmployee: Employee | null = null;

  static styles = css`
    .employee-form,
    .employee-table-container {
      /* padding: 20px; */
      margin-bottom: 25px;
    }
    .employee-formfields {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
    }
    .form-group {
      margin-bottom: 15px;
    }

    .form-group label {
      display: block;
      margin-bottom: 6px;
      font-weight: 600;
    }

    .form-group input {
      width: 100%;
      padding: 10px;
      box-sizing: border-box;
      border: 1px solid #ccc;
      border-radius: 5px;
    }
    .save-btn {
      background: #007bff;
      color: white;
      border: none;
      padding: 6px 12px;
      cursor: pointer;
      border-radius: 5px;
    }
    .clear-btn {
      background: #a3a5a8;
      border: none;
      padding: 6px 12px;
      cursor: pointer;
      border-radius: 5px;
    }
  `;

  handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const formData = new FormData(form);

    const employee: Employee = {
      name: formData.get("name") as string,
      department: formData.get("department") as string,
      designation: formData.get("designation") as string,
      email: formData.get("email") as string,
    };

    this.dispatchEvent(
      new CustomEvent("handle-submit", {
        detail: employee,
        bubbles: true,
        cancelable: true,
      }),
    );

    form.reset();
  }

  render() {
    return html`
      <div class="employee-form">
        <form id="employeeForm" @submit=${this.handleSubmit}>
          <div class="employee-formfields">
            <div class="form-group">
              <label for="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter name"
                .value=${this.selectedEmployee?.name ?? ""}
                required
              />
            </div>

            <div class="form-group">
              <label for="department">Department</label>
              <input
                type="text"
                id="department"
                name="department"
                placeholder="Enter department"
                .value=${this.selectedEmployee?.department ?? ""}
                required
              />
            </div>

            <div class="form-group">
              <label for="designation">Designation</label>
              <input
                type="text"
                id="designation"
                name="designation"
                placeholder="Enter designation"
                .value=${this.selectedEmployee?.designation ?? ""}
                required
              />
            </div>

            <div class="form-group">
              <label for="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter email"
                .value=${this.selectedEmployee?.email ?? ""}
                required
              />
            </div>
          </div>
          <button type="submit" class="save-btn"> ${this.editIndex!=null?html`Update`:html`Save`} </button>
          <button
            type="reset"
            class="clear-btn"
            @click=${() => (this.editIndex = null)}
          >
            Clear
          </button>
        </form>
      </div>
    `;
  }
}
