import { css, html, LitElement } from "lit";
import type { Employee } from "../models/employee";
import { customElement, property } from "lit/decorators.js";
import "../../components/common/form-input";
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
      margin-bottom: 10px;
    }
    .form-group {
      margin-bottom: 15px;
    }

    form-input::part(label) {
      display: block;
      margin-bottom: 6px;
      font-weight: 600;
    }

    form-input::part(input) {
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
    @media (max-width: 992px) {
      .employee-formfields {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 576px) {
      .employee-formfields {
        grid-template-columns: 1fr;
      }
    }
  `;

  handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const nameInput = form.querySelector(
      'form-input[name="name"]',
    ) as HTMLElement & { value: string };

    const departmentInput = form.querySelector(
      'form-input[name="department"]',
    ) as HTMLElement & { value: string };

    const designationInput = form.querySelector(
      'form-input[name="designation"]',
    ) as HTMLElement & { value: string };

    const emailInput = form.querySelector(
      'form-input[name="email"]',
    ) as HTMLElement & { value: string };
    const employee: Employee = {
      name: nameInput.value,
      department: departmentInput.value,
      designation: designationInput.value,
      email: emailInput.value,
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
      <h2>Employee Form</h2>
      <div class="employee-form">
        <form id="employeeForm" @submit=${this.handleSubmit}>
          <div class="employee-formfields">
            <form-input
              .label=${"Name"}
              .type=${"text"}
              .name=${"name"}
              .placeholder=${"Enter name"}
              .required=${true}
              .value=${this.selectedEmployee?.name ?? ""}
              labelClass="labelCSS"
              inputClass="inputCSS"
            ></form-input>

            <form-input
              .label=${"Department"}
              .type=${"text"}
              .name=${"department"}
              .placeholder=${"Enter department"}
              .required=${true}
              .value=${this.selectedEmployee?.department ?? ""}
              labelClass="labelCSS"
              inputClass="inputCSS"
            ></form-input>

            <form-input
              .label=${"Designation"}
              .type=${"text"}
              .name=${"designation"}
              .placeholder=${"Enter designation"}
              .required=${true}
              .value=${this.selectedEmployee?.designation ?? ""}
              labelClass="labelCSS"
              inputClass="inputCSS"
            ></form-input>
            <form-input
              .label=${"Email"}
              .type=${"email"}
              .name=${"email"}
              .placeholder=${"Enter email"}
              .required=${true}
              .value=${this.selectedEmployee?.email ?? ""}
              labelClass="labelCSS"
              inputClass="inputCSS"
            ></form-input>
          </div>
          <button type="submit" class="save-btn">
            ${this.editIndex != null ? html`Update` : html`Save`}
          </button>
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
