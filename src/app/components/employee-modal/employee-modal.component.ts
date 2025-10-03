import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { Employee } from 'src/app/core/models/employee.model';

@Component({
  selector: 'app-employee-modal',
  templateUrl: './employee-modal.component.html',
})
export class EmployeeModalComponent implements OnChanges {
  @Input() employee: Employee | null = null;
  @Input() isOpen = false;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Employee>();

  editableEmployee: Employee | null = null;

  ngOnChanges() {
    // Clone the employee object to avoid mutating the parent directly
    this.editableEmployee = this.employee ? { ...this.employee } : null;
  }

  onClose() {
    this.close.emit();
  }

  onSave() {
    if (!this.editableEmployee) return;

    // Simple validation
    if (!this.editableEmployee.roles?.trim()) {
      alert('Roles cannot be empty');
      return;
    }
    if (!['active', 'inactive'].includes(this.editableEmployee.status)) {
      alert('Status must be active or inactive');
      return;
    }

    // Emit updated employee
    this.save.emit(this.editableEmployee);
    this.onClose();
  }
}
