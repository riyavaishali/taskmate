import { Component } from '@angular/core';
import { TaskassignService } from '../services/taskassign';
import { FormsModule } from '@angular/forms';
import { Taskassign } from '../models/taskassign';

@Component({
  selector: 'app-taskassign',
  imports: [FormsModule],
  templateUrl: './taskassign.html',
  styleUrl: './taskassign.css'
})
export class TaskassignComponent {

 ta: Taskassign = new Taskassign();
 constructor (private ts:TaskassignService){}
submitdata(){
this.ts.addem(this.ta).subscribe(data=>{
  if(data!=null)
    alert("Task assigned")
})
}
}
