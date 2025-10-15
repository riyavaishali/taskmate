import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CregisterService } from '../services/cregister';
import { Cregister } from '../models/cregister';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cregister',
  imports: [FormsModule,CommonModule],
  templateUrl: './cregister.html',
  styleUrl: './cregister.css'
})
export class CregisterComponent {
  cr:Cregister=new Cregister()
  constructor(private crs: CregisterService) {}
  submitdata() {
  this.crs.addem(this.cr).subscribe((data) => {
    if(data!=null)
      alert("Registration successful");
  })
}
}