import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';
import { CommonModule, NgIf } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [NgIf,ReactiveFormsModule,CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  errorMsg='';
  suceesMsg='';
registerForm=new FormGroup({
  fullname:new FormControl('',Validators.required),
  email:new FormControl('',[Validators.required,Validators.email]),
  password:new FormControl('',[Validators.required,Validators.minLength(6)]),
})

  constructor(private auth:AuthService,private router:Router){}

register(){
  debugger
if(this.registerForm.invalid){
  this.errorMsg="please fill all fields correctly";
  return
}
const payload={
  fullname:this.registerForm.value.fullname,
  email:this.registerForm.value.email,
  password:this.registerForm.value.password,
  role:'User'
};
this.auth.registre(payload).subscribe({
  next:()=>{
    this.suceesMsg="Registration Suceesfully";
    this.errorMsg="";
    setTimeout(()=>{
      this.router.navigate(['/auth/login']);
    },1500);
  },
error:(err)=>{
this.errorMsg=err.error||'Email Already Exists';
this.suceesMsg="";
}
});
}
}
