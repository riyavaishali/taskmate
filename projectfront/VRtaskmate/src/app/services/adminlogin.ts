import { Injectable } from '@angular/core';
import url from './serverurl' ;
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Adminlogin } from '../models/adminlogin';
@Injectable({
  providedIn: 'root'
})
export class AdminloginService {
  constructor(private http:HttpClient){}
  getalla():Observable<Adminlogin[]>{
    return this.http.get<Adminlogin[]>(url+"/adminlogin")
  }
  addem(ad:Adminlogin):Observable<Adminlogin>{
       return this.http.post<Adminlogin>(url+"/adminlogin",ad)
  }
  del(cid:any):Observable<any>{
     return this.http.delete(url+"/adminlogin/"+cid)
  }
  update(cid:any,ad:Adminlogin):Observable<Adminlogin>{
    return this.http.put<Adminlogin>(url+"/adminlogin/"+cid,ad)
  }
  search(cid:any):Observable<Adminlogin>{
    return this.http.get<Adminlogin>(url+"/adminlogin/"+cid)
  }
  login(em:any,ps:any):Observable<Adminlogin[]>{
    return this.http.get<Adminlogin[]>(url+"/adminlogin/"+em+"/"+ps)
  }
}
