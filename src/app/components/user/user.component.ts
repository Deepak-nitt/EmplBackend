import { Component, OnInit, HostListener } from '@angular/core';
import { Employee } from 'src/app/core/models/employee.model';
import { EmployeeService } from 'src/app/core/services/employee.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css'],
})
export class UserComponent implements OnInit {
  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];
  selectedDepartment = '';
  sortField: 'name' | 'status' = 'name';
  sortDirection: 'asc' | 'desc' = 'asc';

  selectedEmployee: Employee | null = null; 
  isModalOpen = false; 

  isLoading = false; 
  errorMessage: string | null = null; 

  // Bulk selection
  selectedEmployeeIds: number[] = [];
  lastBulkChange: { ids: number[]; prevStatus: string[]; newStatus: string } | null = null;
  undoAvailable = false;
  undoTimer: any = null;

  constructor(private employeeService: EmployeeService) {}

  ngOnInit() {
    this.loadEmployees();
  }

  async loadEmployees() {
    this.isLoading = true;
    this.errorMessage = null;

    try {
      this.employees = await this.employeeService.getEmployees();
      this.applyFilterAndSort();
    } catch (err: any) {
      this.errorMessage = typeof err === 'string' ? err : 'Failed to load employees';
    } finally {
      this.isLoading = false;
    }
  }

  applyFilterAndSort() {
    this.filteredEmployees = this.selectedDepartment
      ? this.employees.filter(e => e.department?.toLowerCase().includes(this.selectedDepartment.toLowerCase()))
      : [...this.employees];

    this.filteredEmployees.sort((a, b) => {
      let valA: string = a[this.sortField] ?? '';
      let valB: string = b[this.sortField] ?? '';
      valA = valA.toLowerCase();
      valB = valB.toLowerCase();
      if (valA < valB) return this.sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return this.sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }

  onDepartmentFilterChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.selectedDepartment = target.value;
    this.applyFilterAndSort();
  }

  changeSort(field: 'name' | 'status') {
    if (this.sortField === field) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortDirection = 'asc';
    }
    this.applyFilterAndSort();
  }

  async showDetails(id: number | undefined) {
    if (id === undefined) return;
    try {
      this.selectedEmployee = await this.employeeService.getEmployeeById(id);
      this.isModalOpen = true;
    } catch (err: any) {
      this.errorMessage = typeof err === 'string' ? err : 'Failed to fetch employee details';
    }
  }

  async handleEmployeeUpdate(updated: Employee) {
    try {
      await this.employeeService.updateEmployee(updated);
      const index = this.employees.findIndex(e => e.id === updated.id);
      if (index !== -1) this.employees[index] = updated;
      this.applyFilterAndSort();
    } catch (err: any) {
      alert('Failed to update employee: ' + (err?.message || err));
    }
  }

  closeModal() {
    this.isModalOpen = false;
    this.selectedEmployee = null;
  }

  @HostListener('document:keydown.escape')
  handleEscape() {
    if (this.isModalOpen) this.closeModal();
  }

  /** 🔹 Bulk selection helpers */
  isSelected(id?: number) {
    return id != null && this.selectedEmployeeIds.includes(id);
  }

  toggleSelect(id?: number) {
    if (id == null) return;
    const index = this.selectedEmployeeIds.indexOf(id);
    if (index >= 0) this.selectedEmployeeIds.splice(index, 1);
    else this.selectedEmployeeIds.push(id);
  }

  allSelected() {
    return this.filteredEmployees.length > 0 && this.filteredEmployees.every(e => this.selectedEmployeeIds.includes(e.id!));
  }

  toggleSelectAll(event: any) {
    const checked = event.target.checked;
    if (checked) {
      this.filteredEmployees.forEach(e => {
        if (e.id != null && !this.selectedEmployeeIds.includes(e.id)) this.selectedEmployeeIds.push(e.id);
      });
    } else {
      this.filteredEmployees.forEach(e => {
        const index = this.selectedEmployeeIds.indexOf(e.id!);
        if (index >= 0) this.selectedEmployeeIds.splice(index, 1);
      });
    }
  }

  /** 🔹 Bulk status update with undo */
  async bulkUpdateStatus(newStatus: 'active' | 'inactive') {
    const ids = [...this.selectedEmployeeIds];
    if (ids.length === 0) return;

    // store previous statuses for undo
    const prevStatus = ids.map(id => this.employees.find(e => e.id === id)?.status ?? '');

    try {
      for (const id of ids) {
        const emp = this.employees.find(e => e.id === id);
        if (emp) {
          emp.status = newStatus;
          await this.employeeService.updateEmployee(emp);
        }
      }

      this.lastBulkChange = { ids, prevStatus, newStatus };
      this.undoAvailable = true;

      // start 10-second timer
      if (this.undoTimer) clearTimeout(this.undoTimer);
      this.undoTimer = setTimeout(() => {
        this.undoAvailable = false;
        this.lastBulkChange = null;
      }, 10000);

      this.applyFilterAndSort();
    } catch (err) {
      alert('Failed to update some employees: ' + err);
    }
  }

  undoBulkChange() {
    if (!this.lastBulkChange) return;

    const { ids, prevStatus } = this.lastBulkChange;
    ids.forEach((id, i) => {
      const emp = this.employees.find(e => e.id === id);
      if (emp) emp.status = prevStatus[i];
      this.employeeService.updateEmployee(emp!); // async but we don't await
    });

    this.selectedEmployeeIds = [];
    this.undoAvailable = false;
    this.lastBulkChange = null;
    if (this.undoTimer) clearTimeout(this.undoTimer);

    this.applyFilterAndSort();
  }
}
