import { Component } from "@angular/core";

import { FormsModule } from "@angular/forms";
import { Logo } from "../logo/logo";

@Component({
  imports: [FormsModule, Logo],
  selector: "app-nav",
  styleUrl: "./nav.css",
  templateUrl: "./nav.html",
})
export class Nav {
  protected creds: any = {};

  login() {
    console.warn(this.creds);
  }
}
