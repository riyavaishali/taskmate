import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent implements OnInit  {
 usertype="guest"
 constructor(private router:Router){

 }
  ngOnInit(): void {
    this.router.events.subscribe((val:any)=>{
        if(val.url){
            var cemail=localStorage.getItem("cemailid")
            if(cemail!="" || cemail!=null){
              this.usertype="owner"
            }
            else{
                this.usertype="guest"
            }
        }
    })
  }
  logout(){
    localStorage.removeItem('cemailid')
    this.router.navigate(["/login"])
  }
}
