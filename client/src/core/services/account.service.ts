import { HttpClient } from "@angular/common/http";
import { inject, Service, signal } from "@angular/core";

import { tap } from "rxjs";

import { User, USER_LOCAL_STORAGE } from "../../types/user";

@Service()
export class AccountService {
  baseUrl = "https://localhost:5001/api/";

  currentUser = signal<User | null>(null);

  private http = inject(HttpClient);

  login(creds: any) {
    return this.http.post<User>(this.baseUrl + "account/login", creds).pipe(
      tap((user) => {
        if (user) {
          localStorage.setItem(USER_LOCAL_STORAGE, JSON.stringify(user));
          this.currentUser.set(user);
        }
      }),
    );
  }

  logout() {
    localStorage.removeItem(USER_LOCAL_STORAGE);
    this.currentUser.set(null);
  }
}
