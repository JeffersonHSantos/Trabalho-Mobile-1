import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  API = 'https://dummyjson.com/auth/login';

  constructor(private http: HttpClient, private storage: StorageService) {}

  async login(username: string, password: string): Promise<any> {
    const resp = await this.http.post<any>(this.API, { username, password }).toPromise();
    
    await this.storage.set('session', resp);

    return resp;
  }

  async logout(): Promise<void> {
    await this.storage.remove('session');
  }

  async isLoggedIn(): Promise<boolean> {
    const data = await this.storage.get('session');
    return !!data;
  }

  async getSession(): Promise<any> {
    return await this.storage.get('session');
  }
}
