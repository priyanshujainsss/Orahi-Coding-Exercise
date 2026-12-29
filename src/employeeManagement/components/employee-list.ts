import { LitElement, css, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import type { Employee } from "../models/employee";
import "../../components/common/custom-button";
import "../../components/common/delete-confirmation";
@customElement("employee-list")
export class EmployeeList extends LitElement {
  @property({ type: Array })
  employees: Employee[] = [];

  @state()
  deleteOpen = false;

  @state()
  deleteIndex: number | null = null;
  static styles = css`
    :host {
      display: block;
      width: 100%;
    }

    .employee-notfound {
      display: flex;
      justify-content: center;
      padding: 20px;
    }

    .table-container {
      width: 100%;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      border: 1px solid #ddd;
      border-radius: 6px;
    }

    .employee-table {
      min-width: 750px;
      width: 100%;
    }

    .table-header,
    .table-row {
      display: flex;
      align-items: center;
      width: 100%;
      box-sizing: border-box;
    }

    .table-header {
      background-color: #f4f4f4;
      font-weight: 600;
    }

    .table-row {
      border-top: 1px solid #ddd;
    }

    .column {
      flex: 1;
      min-width: 0;
      padding: 14px;
      box-sizing: border-box;
      overflow-wrap: anywhere;
    }

    .name-column {
      flex: 1.3;
    }

    .department-column {
      flex: 1;
    }

    .designation-column {
      flex: 1;
    }

    .email-column {
      flex: 1.5;
    }

    .action-column {
      flex: 1;
      min-width: 148px;
    }

    .btn-row {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .mobile-icon {
      display: none;
      width: 16px;
      height: 16px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .desktop-text {
      display: inline;
    }

    @media (max-width: 600px) {
      .mobile-icon {
        display: block;
      }

      .desktop-text {
        display: none;
      }

      .btn-row {
        gap: 6px;
      }
    }
  `;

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
    this.deleteOpen = true;
    this.deleteIndex = index;
  }
  cancelDelete() {
    this.deleteOpen = false;
    this.deleteIndex = null;
  }
  confirmDelete() {
    this.dispatchEvent(
      new CustomEvent("delete-employee", {
        detail: this.deleteIndex,
        bubbles: true,
        composed: true,
      }),
    );
    this.cancelDelete();
  }
  render() {
    return html`
      <h3>Employee List</h3>

      ${!this.employees?.length
        ? html` <h4 class="employee-notfound">No Employees found</h4> `
        : html`
            <div class="table-container">
              <div class="employee-table">
                <!-- Table Header -->
                <div class="table-header">
                  <div class="column name-column">Name</div>
                  <div class="column department-column">Department</div>
                  <div class="column designation-column">Designation</div>
                  <div class="column email-column">Email</div>
                  <div class="column action-column">Actions</div>
                </div>

                <!-- Employee Rows -->
                ${this.employees.map(
                  (employee, index) => html`
                    <div class="table-row">
                      <div class="column name-column">${employee?.name}</div>

                      <div class="column department-column">
                        ${employee?.department}
                      </div>

                      <div class="column designation-column">
                        ${employee?.designation}
                      </div>

                      <div class="column email-column">${employee?.email}</div>

                      <div class="column action-column">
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

                            <span class="desktop-text"> Edit </span>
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

                            <span class="desktop-text"> Delete </span>
                          </custom-button>
                        </div>
                      </div>
                    </div>
                  `,
                )}
              </div>
            </div>
          `}

      <delete-confirmation
        .open=${this.deleteOpen}
        @cancel-delete=${this.cancelDelete}
        @confirm-delete=${this.confirmDelete}
      >
      </delete-confirmation>
    `;
  }
}
