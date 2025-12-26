import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, of } from 'rxjs';

export type UserRespose = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
};

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly http = inject(HttpClient);

  private readonly api = 'https://jsonplaceholder.typicode.com/users';

  public getUsers(): Observable<UserRespose[]> {
    return this.http.get<UserRespose[]>(this.api);
  }

  public getUsersById(id:string): Observable<UserRespose> {
    return this.http.get<UserRespose>(`${this.api}/${id}`);
  }
}
