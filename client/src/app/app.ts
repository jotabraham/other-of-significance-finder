import { Component, inject, OnInit, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { firstValueFrom } from "rxjs";

import { AccountService } from "../core/services/account.service";
import { Home } from "../features/home/home";
import { Nav } from "../layout/nav/nav";
import { User, USER_LOCAL_STORAGE } from "../types/user";

@Component({
  imports: [Nav, Home],
  selector: "app-root",
  styleUrl: "./app.css",
  templateUrl: "./app.html",
})
export class App implements OnInit {
  private accountService = inject(AccountService);

  private readonly http = inject(HttpClient);

  protected readonly title = signal("Dating App");

  // protected: property available for class and template
  protected members = signal<any>([]);

  async ngOnInit() {
    this.members.set(await this.getMembers());
    this.setCurrentUser();
  }

  async getMembers() {
    try {
      return await firstValueFrom(this.http.get<User[]>("https://localhost:5001/api/members"));
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  setCurrentUser() {
    const userString = localStorage.getItem(USER_LOCAL_STORAGE);

    if (!userString) return;

    const user: User = JSON.parse(userString);

    this.accountService.currentUser.set(user);
  }
}
