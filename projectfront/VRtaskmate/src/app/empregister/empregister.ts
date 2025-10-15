import { Component } from '@angular/core';
import { Eregister } from '../models/eregister';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { EregisterService } from '../services/eregister';
@Component({
  selector: 'app-empregister',
  imports: [FormsModule,CommonModule],
  templateUrl: './empregister.html',
  styleUrl: './empregister.css'
})
export class EmpregisterComponent {
    er:Eregister=new Eregister()
    constructor(private ers:EregisterService){}
    submitData() {
  this.ers.addem(this.er).subscribe((data) => {
    if(data!=null)
      alert("Registration successful");
  });
}
}
