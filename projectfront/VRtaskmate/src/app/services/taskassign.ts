import { Injectable } from '@angular/core';
import url from './serverurl' ;
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Taskassign } from '../models/taskassign';
@Injectable({
  providedIn: 'root'
})
export class TaskassignService {
  constructor(private http:HttpClient){}
  getallt():Observable<Taskassign[]>{
    return this.http.get<Taskassign[]>(url+"/taskassign")
  }
  addem(ad:Taskassign):Observable<Taskassign>{
       return this.http.post<Taskassign>(url+"/taskassign",ad)
  }
  del(tid:any):Observable<any>{
     return this.http.delete(url+"/Taskassign/"+tid)
  }
  update(tid:any,ad:Taskassign):Observable<Taskassign>{
    return this.http.put<Taskassign>(url+"/taskassign/"+tid,ad)
  }
  search(tid:any):Observable<Taskassign>{
    return this.http.get<Taskassign>(url+"/taskassign/"+tid)
  }
}
