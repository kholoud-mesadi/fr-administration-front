import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiHelperService {

  private readonly base_url = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  get<T>(endpoint: string): Observable<T> {
    return this.http.get<T>(this.base_url + endpoint);
  }

  post<T>(endpoint: string, data: unknown): Observable<T> {
    return this.http.post<T>(this.base_url + endpoint, data);
  }

  put<T>(endpoint: string, data: unknown): Observable<T> {
    return this.http.put<T>(this.base_url + endpoint, data);
  }

  delete<T>(endpoint: string): Observable<T> {
    return this.http.delete<T>(this.base_url + endpoint);
  }
}