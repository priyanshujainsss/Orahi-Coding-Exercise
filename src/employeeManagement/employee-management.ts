import { LitElement, css, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import type { Employee } from "./models/employee";
import "./components/employee-list";
import "./components/employee-form";
@customElement("employee-management")
export class EmployeeManagement extends LitElement {
  static styles = css`
    :host {
      overflow: auto;
      width: 100vw;
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 10px 0px 0px 10px;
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

  @state()
  employees: Employee[] = [
    {
      name: "John Doe",
      department: "IT",
      designation: "Software Developer",
      email: "john@example.com",
    },
    {
      name: "Jane Smith",
      department: "HR",
      designation: "HR Manager",
      email: "jane@example.com",
    },
  ];
  @state()
  editIndex: number | null = null;
  @state()
  selectedEmployee: Employee | null = null;

  deleteEmployee(event: CustomEvent<number>) {
    this.employees = this.employees.filter((_, ind) => ind !== event?.detail);
  }
  handleEdit(event: CustomEvent<[Employee, number]>) {
    const [employee, index] = event.detail;

    this.editIndex = index;
    this.selectedEmployee = {...employee};
  }
  handleSubmit(event: CustomEvent<Employee>) {
    const employee = event.detail;
    if (this.editIndex != null) {
      this.employees = this.employees.map((emp, index) =>
        index === this.editIndex ? employee : emp,
      );

      this.editIndex = null;
    } else {
      this.employees = [...this.employees, employee];
    }
     this.editIndex = null;
  this.selectedEmployee = null;
  }
  render() {
    return html`
      <h2>Employee Management</h2>
      <employee-form
        @handle-submit=${this.handleSubmit}
        .selectedEmployee=${this.selectedEmployee}
        .editIndex=${this.editIndex}
      ></employee-form>
      <hr />
      <employee-list
        .employees=${this.employees}
        @edit-employee=${this.handleEdit}
        @delete-employee=${this.deleteEmployee}
      ></employee-list>
    `;
  }
}

// declare global {
//   interface HTMLElementTagNameMap {
//     'employee-management': EmployeeManagement
//   }
// }
