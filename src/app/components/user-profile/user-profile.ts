import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet, RouterLink, RouterLinkActive, NavigationStart, NavigationEnd, NavigationError, NavigationCancel, Event } from '@angular/router';
import { CommonModule, NgIf } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-user-profile',
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, NgIf],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css'
})
export class UserProfile implements OnInit {
  userId: string | null = null;
  user: any = null; // We'll create mock user data
  loading: boolean = false;

  constructor(
    private route: ActivatedRoute,  // To read route parameters
    private router: Router ,       // To navigate programmatically
    private auth: AuthService,

  ) { 
    this.router.events.subscribe((event: Event) => {
      if (event instanceof NavigationStart) {
        this.loading = true;
        console.log('Navigation started!', event.url);
      }

      if (event instanceof NavigationEnd)  {
        this.loading = false;
        console.log('Navigation ended!', event.url);
      }

      if (event instanceof NavigationCancel) {
        this.loading = false;
        console.log('Navigation canceled!', event.url);
      }

      if (event instanceof NavigationError) {
        this.loading = false;
        console.error('Navigation error!', event.error);
      }
    });
  }

  ngOnInit() {
    // Method 1: Using snapshot (gets value once)
    this.userId = this.route.snapshot.paramMap.get('id');

    // Method 2: Using observable (updates when route changes)
    this.route.paramMap.subscribe(params => {
      this.userId = params.get('id');
      this.loadUserData();
    });
  }

  loadUserData() {
    // Mock user data - in real app, you'd call a service
    const mockUsers = {
      '123': { id: '123', name: 'John Doe', email: 'john@example.com', role: 'Developer' },
      '456': { id: '456', name: 'Jane Smith', email: 'jane@example.com', role: 'Designer' },
      '789': { id: '789', name: 'Bob Johnson', email: 'bob@example.com', role: 'Manager' }
    };

    this.user = mockUsers[this.userId as keyof typeof mockUsers] || null;
  }

  goBack() {
    this.router.navigate(['/routing']);
  }

  // Child route navigation absolute path
  // editUser() {
  //   this.router.navigate(['/routing/user', this.userId, 'edit']);
  // }

  // goToSettings() {
  //   this.router.navigate(['/routing/user', this.userId, 'settings']);
  // }

  // Child route navigation relative path
  editUser() {
    this.router.navigate(['edit'], { relativeTo: this.route });
  }

  goToSettings() {
    this.router.navigate(['settings'], { relativeTo: this.route });
  }

  login() {
    this.auth.login();
  }

  logout() {
    this.auth.logout();
  }
}