import { Component, signal } from "@angular/core";
import { Logo } from "../../layout/logo/logo";

@Component({
  imports: [Logo],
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
