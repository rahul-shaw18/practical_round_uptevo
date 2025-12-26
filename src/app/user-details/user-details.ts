import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService, UserRespose } from '../services/api-service';
import { map, switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-user-details',
  imports: [],
  templateUrl: './user-details.html',
  styleUrl: './user-details.css',
})
export class UserDetails implements OnInit {
  private router = inject(Router);
  protected readonly apiService = inject(ApiService);
  protected user = signal<UserRespose>({} as UserRespose);
  protected activatedRoute = inject(ActivatedRoute);
  protected userId = signal<string>('');

  ngOnInit(): void {
    this.activatedRoute.paramMap
      .pipe(
        map((params) => params.get('userid') as string),
        tap((userId) => this.userId.set(userId)),
        switchMap((userId) => this.apiService.getUsersById(userId))
      )
      .subscribe({
        next: (res) => this.user.set(res),
      });
  }
  backToUser() {
    this.router.navigate(['/user']);
  }
}
