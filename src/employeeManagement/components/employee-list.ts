import { LitElement, css } from "lit";
import { customElement, property } from "lit/decorators.js";
import { html } from "lit/static-html.js";
import type { Employee } from "../models/employee";

@customElement("employee-list")
export class EmployeeList extends LitElement {
  @property({ type: Array })
  employees: Employee[] = [];

  static styles = css`
    .employee-notfound {
      display: flex;
      justify-content: center;
      padding: 10px;
    }
    .employee-table {
      width: 100%;
      border-collapse: collapse;
    }

    .employee-table th,
    .employee-table td {
      padding: 12px;
      border: 1px solid #ddd;
      text-align: left;
    }

    .employee-table th {
      background-color: #f4f4f4;
    }

    .edit-btn {
      background: #007bff;
      color: white;
      border: none;
      padding: 6px 12px;
      cursor: pointer;
      border-radius: 5px;
    }

    .delete-btn {
      background: #dc3545;
      color: white;
      border: none;
      padding: 6px 12px;
      cursor: pointer;
      border-radius: 5px;
    }
   
  `;

  // Edit employee and send event to parent
  handleEdit(employee: Employee, index: number) {
    this.dispatchEvent(
      new CustomEvent("edit-employee", {
        detail: [employee, index],
        bubbles: true,
        composed: true,
      }),
    );
  }

  deleteEmployee(index: number) {
    this.dispatchEvent(
      new CustomEvent("delete-employee", {
        detail: index,
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    return html`
      <h3>Employee List</h3>

      ${this.employees?.length == 0
        ? html`<h4 class="employee-notfound">No Employees found</h4>`
        : html` <table class="employee-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              ${this.employees?.map(
                (employee, index) => html`
                  <tr>
                    <td>${employee?.name}</td>
                    <td>${employee?.department}</td>
                    <td>${employee?.designation}</td>
                    <td>${employee?.email}</td>
                    <td>
                      <button
                        type="button"
                        class="edit-btn"
                        @click=${() => {
                          this.handleEdit(employee, index);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        class="delete-btn"
                        @click=${() => this.deleteEmployee(index)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                `,
              )}
            </tbody>
          </table>`}
    `;
  }
}
