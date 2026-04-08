import { Component, NgModule } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Route, Router } from '@angular/router';
import { CommonModule, NgIf } from '@angular/common';
import { FormsModule, NgModel } from '@angular/forms';


@Component({
  selector: 'app-header',
  imports: [CommonModule,NgIf,FormsModule],
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  isLoggedIn=false;
  username='';
  isSidebarOpen=false;
  searchText:string='';
constructor(private auth:AuthService,private router:Router ){

}
ngOnInit(){
  this.isLoggedIn=this.auth.isLoggedIn();
  this.username=this.auth.getUserName();
}
goToLogin(){
this.router.navigate(['auth/login']);
}
Logout(){
 this.auth.logouttoken();
 this.isLoggedIn=false;
 this.router.navigate(['/auth/login']);
}

Userdashoboardopen(){
  this.router.navigate(['/'])
}
searchProduct(){
 this.searchText=this.searchText.trim().replace(/\s+/g,' ');
  if(!this.searchText) return;
  this.router.navigate(['/'],{
    queryParams:{search:this.searchText}
  });
}
onSearchTextChange(){
  if(this.searchText.trim()===''){
    this.router.navigate(['/']);
  }
}
}
