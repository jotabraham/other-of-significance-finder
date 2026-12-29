import { Component, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { AccountService } from "../../core/services/account.service";
import { Logo } from "../logo/logo";

@Component({
  imports: [FormsModule, Logo],
  selector: "app-nav",
  styleUrl: "./nav.css",
  templateUrl: "./nav.html",
})
export class Nav {
  private accountService = inject(AccountService);
  protected creds: any = {};
  protected loggedIn = signal(false);

  login() {
    this.accountService.login(this.creds).subscribe({
      next: (result) => {
        (this.loggedIn.set(true), console.warn(result));
      },
      error: (error) => alert(error),
    });
  }

  logout() {
    this.loggedIn.set(false);
    this.creds = {};
  }
}
