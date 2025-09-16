import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-routing-demo',
  imports: [RouterLink],
  templateUrl: './routing-demo.html',
  styleUrl: './routing-demo.css'
})
export class RoutingDemo {
  constructor(private router: Router) { }

  navigateToUser(userId: string) {
    if (userId.trim()) {
      this.router.navigate(['/routing/user', userId]);
    }
  }
}
