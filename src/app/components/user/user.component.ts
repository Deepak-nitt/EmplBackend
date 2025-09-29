import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';


interface Employee{
  id?: number;
  name: string;
  department: string;
  email: string;
  status: string;
  roles:string;

} 

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})


export class UserComponent implements OnInit {

  employee: Employee[]=[];
  getEmployeeById: Employee[]=[];
  newEmployee:Employee={name:'', department:'', email: '',status:'',roles:''};
  editEmployee:Employee | null =null;


  constructor(private http: HttpClient) {}

  ngOnInit(): void {
      this.fetchEmployees();
  }

  fetchEmployees(){
    this.http.get<Employee[]>('http://localhost:8080/api/employees')
    .subscribe({
      next:(data)=> this.employee=data,
      error: (err)=> console.log("Error fetching the employee",err)
      
    });

  }

  // getEmployees(){
  //   this.http.get<Employee[]>(`http://localhost:8080/api/employees/${id}`)
  //   .subscribe({
  //     next:(data)=> this.employee=data,
  //     error: (err)=> console.log("Error fetching the employee",err)
      
  //   });

  // }

  // addEmployee() {
  //   if (!this.newEmployee.department || !this.newEmployee.status) return;
  //   this.http.post<Employee>('http://localhost:3000/students', this.newEmployee)
  //     .subscribe({
  //       next: (user) => {
  //         this.employee.push(user);
  //         this.newEmployee = { department: '', status: '' };
  //       },
  //       error: (err) => console.error('Error adding user', err)
  //     });


  startEdit(employee: Employee) {
    this.editEmployee = { ...employee };
  }

  saveEdit() {
    if (!this.editEmployee?.id) return;
    this.http.put<Employee>(`http://localhost:3000/api/employees/${this.editEmployee.id}`, this.editEmployee)
      .subscribe({
        next: (updated) => {
          const index = this.employee.findIndex(u => u.id === updated.id);
          if (index > -1) this.employee[index] = updated;
          this.editEmployee = null;
        },
        error: (err) => console.error('Error updating user', err)
      });
  }

  cancelEdit() {
    this.editEmployee = null;
  }
  

  }












