import { Component } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-authlanding-page',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './authlanding-page.component.html',
  styleUrl: './authlanding-page.component.css'
})
export class AuthlandingPageComponent {
    constructor(private auth:AuthService,private router:Router){}

ngOnInit():void{
    
    // if(!this.auth.isLoggedIn())return;

    // const role=this.auth.getUserRole();
    // if(role==='Admin'){
    //   this.router.navigate(['/dashboard/admin-dashboard']);
    // }
    // else{
    //   this.router.navigate(['/dashboard/user-dashboard']);
    // }

  }
}
