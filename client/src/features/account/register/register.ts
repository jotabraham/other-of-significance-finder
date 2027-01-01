import { Component, inject, input, output } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { RegisterCreds, User } from "../../../types/user";
import { AccountService } from "../../../core/services/account.service";

@Component({
  imports: [FormsModule],
  selector: "app-register",
  styleUrl: "./register.css",
  templateUrl: "./register.html",
})
export class Register {
  private accountService = inject(AccountService);

  protected creds = {} as RegisterCreds;

  cancelRegister = output<boolean>();

  cancel() {
    this.cancelRegister.emit(false);
  }

  register() {
    this.accountService.register(this.creds).subscribe({
      next: (response) => {
        console.warn(response);
        this.cancel();
      },
      error: (error) => console.warn(error),
    });
  }
}
