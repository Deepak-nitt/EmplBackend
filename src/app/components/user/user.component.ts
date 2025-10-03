import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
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

  constructor(private employeeService: EmployeeService) {}

  ngOnInit() {
    this.loadEmployees();
  }

  async loadEmployees() {
    try {
      this.employees = await this.employeeService.getEmployees();
      this.applyFilterAndSort();
    } catch (err: any) {
      alert(err);
    }
  }

  applyFilterAndSort() {
    // Filter by department
    this.filteredEmployees = this.selectedDepartment
      ? this.employees.filter(e => e.department.toLowerCase().includes(this.selectedDepartment.toLowerCase()))
      : [...this.employees];

    // Sort
    this.filteredEmployees.sort((a, b) => {
      let valA = a[this.sortField], valB = b[this.sortField];
      if (this.sortField === 'name') {
        valA = valA.toLowerCase(); valB = valB.toLowerCase();
      }
      if (valA < valB) return this.sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return this.sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }

  onDepartmentFilterChange(event: any) {
    this.selectedDepartment = event.target.value;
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


  showDetails(id:number){
    
  }
  }

