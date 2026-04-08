import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private api="https://localhost:7024/api/auth"
  constructor(private http:HttpClient) {

   }
   login(data:any){
    return this.http.post(`${this.api}/login`,data);
   }
   registre(data:any){
    return this.http.post(`${this.api}/register`,data);
   }
   saveToken(token:string){
    localStorage.setItem('token',token);
   }
   getToken(){                      
    return localStorage.getItem('token');
   }
   logouttoken(){
    localStorage.removeItem('token');
   }
   isLoggedIn():boolean{
    return !!this.getToken();
   } 
   getUserRole():string|null
   {
    debugger
    const token=this.getToken();  
    if(!token) return null;
    try{
    const payload=token.split('.')[1];
    const Base64=payload.replace(/-/g,'+').replace(/_/g,'/');
    const decodePayload=JSON.parse(atob(Base64));
    return decodePayload.role??null;
    }
        catch(error)
        {
          console.error('Token is failed',error);
          
        }
    return null;
   }
    getUserName(){
      const token=localStorage.getItem('token');
      if(!token)return '';
      const decode:any =jwtDecode(token);// jwtDecode npm install to decode token
     const fullname= decode["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"];
     return fullname?fullname.split(' ')[0]:'';
    }
}
// EXAM DOST - Ankit Goyal 