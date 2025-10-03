import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http'; 
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { UserComponent } from './components/user/user.component';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from './components/header/header.component';
import { EmployeeModalComponent } from './components/employee-modal/employee-modal.component';
import { LeaderBoardComponent } from './components/leader-board/leader-board.component';




@NgModule({
  declarations: [AppComponent, UserComponent, HeaderComponent,EmployeeModalComponent, LeaderBoardComponent],

  imports: [
    BrowserModule,
    AppRoutingModule , FormsModule , HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
