import { Component, inject, OnInit, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { firstValueFrom } from "rxjs";

import { Nav } from "../layout/nav/nav";

@Component({
  imports: [Nav],
  selector: "app-root",
  styleUrl: "./app.css",
  templateUrl: "./app.html",
})
export class App implements OnInit {
  private readonly http = inject(HttpClient);

  protected readonly title = signal("Dating App");

  // protected: property available for class and template
  protected members = signal<any>([]);

  async ngOnInit() {
    this.members.set(await this.getMembers());
  }

  async getMembers() {
    try {
      return await firstValueFrom(this.http.get("https://localhost:5001/api/members"));
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
}
