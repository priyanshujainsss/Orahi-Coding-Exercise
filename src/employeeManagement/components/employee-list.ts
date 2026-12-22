import { LitElement, css } from "lit";
import { customElement, property } from "lit/decorators.js";
import { html } from "lit/static-html.js";
import type { Employee } from "../models/employee";
import "../../components/common/custom-button";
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
    .table-container {
      width: 100%;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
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
      overflow: auto;
    }

    .employee-table th {
      background-color: #f4f4f4;
    }

   .btn-row{
    display:flex;
    gap:10px;
    border:none
   }
    .mobile-icon{
      display:none;
      width:16px;
      height:16px;
      fill:white  
    }
    @media(max-width:425px){
      .mobile-icon{
        display:flex
      }
      .desktop-text{
        display:none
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
        : html`
            <div class="table-container">
              <table class="employee-table">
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
                          <div class="btn-row">
                            <custom-button
                              .variant=${"edit"}
                              @handle-click=${() =>
                                this.handleEdit(employee, index)}
                            >
                              <svg viewBox="0 0 24 24" class="mobile-icon">
                                <path d="M12 20h9" />
                                <path
                                  d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z"
                                />
                              </svg>
                              <span class="desktop-text">Edit</span>
                            </custom-button>
                            <custom-button
                              .variant=${"delete"}
                              @handle-click=${() => this.deleteEmployee(index)}
                            >
                              <svg viewBox="0 0 24 24" class="mobile-icon">
                                <path d="M3 6h18" />
                                <path d="M8 6V4h8v2" />
                                <path d="M19 6l-1 14H6L5 6" />
                                <path d="M10 11v5M14 11v5" />
                              </svg>

                              <span class="desktop-text"
                                >Delete</span
                              ></custom-button
                            >
                          </div>
                        </td>
                      </tr>
                    `,
                  )}
                </tbody>
              </table>
            </div>
          `}
    `;
  }
}
