import { HttpClient } from "@angular/common/http";
import { inject, Service, signal } from "@angular/core";

import { tap } from "rxjs";

import { LoginCreds, RegisterCreds, User, USER_LOCAL_STORAGE } from "../../types/user";

@Service()
export class AccountService {
  baseUrl = "https://localhost:5001/api/";

  currentUser = signal<User | null>(null);

  private http = inject(HttpClient);

  login(creds: LoginCreds) {
    return this.http.post<User>(this.baseUrl + "account/login", creds).pipe(
      tap((user) => {
        if (user) {
          this.setCurrentUser(user);
        }
      }),
    );
  }

  logout() {
    localStorage.removeItem(USER_LOCAL_STORAGE);
    this.currentUser.set(null);
  }

  private setCurrentUser(user: User) {
    localStorage.setItem(USER_LOCAL_STORAGE, JSON.stringify(user));
    this.currentUser.set(user);
  }

  register(creds: RegisterCreds) {
    return this.http.post<User>(this.baseUrl + "account/register", creds).pipe(
      tap((user) => {
        if (user) {
          this.setCurrentUser(user);
        }
      }),
    );
  }
}
