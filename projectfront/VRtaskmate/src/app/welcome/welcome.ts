import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.html',
})
export class Welcome implements OnInit {
  companyName: string = '';

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.companyName = this.route.snapshot.paramMap.get('companyName') || '';
  }

  goToEmployeeRegister() {
    this.router.navigate(['/empregister']);
  }

  goToTaskAssign() {
    // Navigate to task assign page (create this route separately)
    this.router.navigate(['/task-assign']);
  }
}
