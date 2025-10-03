import { Component ,OnInit } from '@angular/core';
import { EmployeeService } from 'src/app/core/services/employee.service';

@Component({
  selector: 'app-leader-board',
  templateUrl: './leader-board.component.html',
  styleUrls: ['./leader-board.component.css'],
})
export class LeaderBoardComponent implements OnInit {
  departments: { department: string; count: number }[] = [];
  isLoading = true;
  error = '';

  constructor(private employeeService: EmployeeService) {}

  ngOnInit() {
    this.loadCounts();

    // Optional: Polling every 10 seconds for "real-time" updates
    setInterval(() => {
      this.loadCounts();
    }, 10000);
  }

  async loadCounts() {
    this.isLoading = true;
    this.error = '';
    try {
      this.departments = await this.employeeService.getDepartmentCounts();
    } catch (err: any) {
      this.error = err?.message || err;
    } finally {
      this.isLoading = false;
    }
  }
}
