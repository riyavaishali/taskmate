import { Injectable } from '@angular/core';
import url from './serverurl' ;
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cregister } from '../models/cregister';

@Injectable({
  providedIn: 'root'
})
export class CregisterService {
  constructor(private http:HttpClient){}
  getallc():Observable<Cregister[]>{
    return this.http.get<Cregister[]>(url+"/cregister")
  }
  addem(cr:Cregister):Observable<Cregister>{
       return this.http.post<Cregister>(url+"/cregister",cr)
  }
  del(cid:any):Observable<any>{
     return this.http.delete(url+"/Cregister/"+cid)
  }
  update(cid:any,ad:Cregister):Observable<Cregister>{
    return this.http.put<Cregister>(url+"/cregister/"+cid,ad)
  }
  login(em:any,ps:any):Observable<Cregister[]>{
    return this.http.get<Cregister[]>(url+"/cregister/"+em+"/"+ps)
  }
  searchbyemail(em:any):Observable<Cregister>{
    return this.http.get<Cregister>(url+"/cregister/"+em)
  }
}