import { Injectable } from '@angular/core';
import url from './serverurl' ;
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Eregister } from '../models/eregister';
@Injectable({
  providedIn: 'root'
})
export class EregisterService {
  constructor(private http:HttpClient){}
  getalle():Observable<Eregister[]>{
    return this.http.get<Eregister[]>(url+"/eregister")
  }
  addem(er:Eregister):Observable<Eregister>{
       return this.http.post<Eregister>(url+"/eregister",er)
  }
  del(empid:any):Observable<any>{
     return this.http.delete(url+"/eregister/"+empid)
  }
  update(empid:any,ad:Eregister):Observable<Eregister>{
    return this.http.put<Eregister>(url+"/eregister/"+empid,ad)
  }
  search(empid:any):Observable<Eregister>{
    return this.http.get<Eregister>(url+"/eregister/"+empid)
  }
  login(em:any,ps:any):Observable<Eregister[]>{
    return this.http.get<Eregister[]>(url+"/eregister/"+em+"/"+ps)
  }
  searchbyemail(em:any):Observable<Eregister>{
    return this.http.get<Eregister>(url+"/eregister/"+em)
  }
}
