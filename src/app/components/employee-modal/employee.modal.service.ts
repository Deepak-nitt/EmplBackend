import { Injectable } from '@angular/core';
import axios from 'axios';
import { Employee } from 'src/app/core/models/employee.model';


@Injectable({ providedIn: 'root' })
export class EmployeeModalService {


//   private apiUrl = `http://localhost:8080/api/employees/${this.id}`;

//   async getEmployees(): Promise<Employee[]> {
//     try {
//       const res = await axios.get<Employee[]>(this.apiUrl);
//       return res.data;
//     } catch (err: any) {
//       throw err.response?.data || 'Failed to fetch employees';
//     }
//   }

  
}
