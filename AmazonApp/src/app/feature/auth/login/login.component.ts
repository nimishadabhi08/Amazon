import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';
import { CommonModule, NgIf } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,NgIf,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
form=new FormGroup({
  email:new FormControl('',[Validators.required,Validators.email]),
  password:new FormControl('',[Validators.required,Validators.minLength(6)])
})
constructor(private auth:AuthService,private router:Router){

}
login(){
  if(this.form.invalid){
    this.form.markAllAsTouched();
    return
  }
  this.auth.login(this.form.value).subscribe((response:any)=>{
    this.auth.saveToken(response.token);
    const role=this.auth.getUserRole();
    if(role==='Admin'){
      this.router.navigate(['/dashboard/admin-dashboard']);
    }
    else{
       this.router.navigate(['/dashboard/user-dashboard']);
    }
  })
}
}
