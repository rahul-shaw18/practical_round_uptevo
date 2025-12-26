import { Component, inject, signal } from '@angular/core';
import { ApiService, UserRespose } from '../services/api-service';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  protected readonly apiService = inject(ApiService);
  protected readonly users = signal<UserRespose[]>([]);
  protected readonly filterUser = signal<UserRespose[]>([]);
  protected inputSearch = signal<string>('');


  ngOnInit(): void {
    this.apiService.getUsers().subscribe({
      next: (res) => {
        console.log(res);
        this.users.set(res);
        this.filterUser.set(res);
      },
      error: (err) => {
        if (err instanceof Error) {
          this.users.set([]);
          this.filterUser.set([]);

          new Error('An error occurred: ' + err.message);
        }
      },
      complete: () => {},
    });

  }

  onInput(event: Event) {
    const input = event.target as HTMLInputElement;

    this.inputSearch.set(input.value)
    this.filterUser.set(
      this.users().filter(
        (user) =>
          user.name.toLowerCase().includes(this.inputSearch().toLowerCase()) ||
          user.username.toLowerCase().includes(this.inputSearch().toLowerCase()) ||
          user.email.toLowerCase().includes(this.inputSearch().toLowerCase())
      )
    );
  }
}
