import { Component, inject } from "@angular/core";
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
  protected accountService = inject(AccountService);
  protected creds: any = {};

  login() {
    this.accountService.login(this.creds).subscribe({
      next: (result) => {
        console.warn(result);
        this.creds = {};
      },
      error: (error) => alert(error.message),
    });
  }

  logout() {
    this.accountService.logout();
    this.creds = {};
  }
}
