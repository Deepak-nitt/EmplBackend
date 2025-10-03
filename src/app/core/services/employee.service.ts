import { Injectable } from '@angular/core';
import axios from 'axios';
import { Employee } from '../models/employee.model';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private apiUrl = 'http://localhost:8080/api/employees';

  async getEmployees(): Promise<Employee[]> {
    try {
      const res = await axios.get<Employee[]>(this.apiUrl);
      return res.data;
    } catch (err: any) {
      throw err.response?.data || 'Failed to fetch employees';
    }
  }

  async getEmployeeById(id: number): Promise<Employee> {
    try {
      const res = await axios.get<Employee>(`${this.apiUrl}/${id}`);
      return res.data;
    } catch (err: any) {
      throw err.response?.data || 'Failed to fetch employee details';
    }
  }

  async updateEmployee(emp: Employee): Promise<Employee> {
    if (!emp.id) throw new Error('Employee ID is required for update');
    try {
      const res = await axios.put<Employee>(`${this.apiUrl}/${emp.id}`, emp);
      return res.data;
    } catch (err: any) {
      throw err.response?.data || 'Failed to update employee';
    }
  }

  // employee.service.ts
  async getDepartmentCounts(): Promise<
    { department: string; count: number }[]
  > {
    try {
      const res = await axios.get<{ department: string; count: number }[]>(
        `${this.apiUrl}/department-counts`
      );
      return res.data;
    } catch (err: any) {
      throw err.response?.data || 'Failed to fetch department counts';
    }
  }
}
