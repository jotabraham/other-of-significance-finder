import { Component, signal } from "@angular/core";
import { Logo } from "../../layout/logo/logo";
import { Register } from "../account/register/register";

@Component({
  imports: [Logo, Register],
  selector: "app-home",
  styleUrl: "./home.css",
  templateUrl: "./home.html",
})
export class Home {
  protected registerMode = signal(false);

  showRegister() {
    this.registerMode.set(true);
  }
}
