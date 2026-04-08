import { Component } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { last } from 'rxjs';
import { NgClass, NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-user-dashboard',
  imports: [NgClass,NgFor,NgIf],
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.css'
})
export class UserDashboardComponent {
username='';
activeTab='dashboard';
menuItems=[
  {
    id:'dashboard',label:'Dashboard'
  },
  {
    id:'orders',label:'My Orders'
  },
  {
    id:'address',label:'Address'
  },
  {
    id:'profile',label:'Profile'
  }
]
  constructor(private auth:AuthService){

}
ngOnInit(){
  this.username =this.auth.getUserName();
}
logout(){
  this.auth.logouttoken();
}
}
