import { inject } from "@angular/core"
import { AuthService } from "../services/auth.service"
import { HttpInterceptorFn } from "@angular/common/http";

export const tokenIntercepter:HttpInterceptorFn=(req,next)=>{
    const auth=inject(AuthService);
    const token=auth.getToken();
    if(token){
        req=req.clone(
            {
                setHeaders:{Authorization:`Bearer ${token}`
              }
                
            }
              
        );
    }
    return next(req);
};