import { Component, input, output } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { RegisterCreds, User } from "../../../types/user";

@Component({
  imports: [FormsModule],
  selector: "app-register",
  styleUrl: "./register.css",
  templateUrl: "./register.html",
})
export class Register {
  protected creds = {} as RegisterCreds;
  membersFromHome = input.required<User[]>();
  cancelRegister = output<boolean>();

  cancel() {
    this.cancelRegister.emit(false);
  }

  register() {
    console.warn(this.creds);
  }
}
