import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  private readonly http = inject(HttpClient);

  protected readonly title = signal('Dating App');

  ngOnInit(): void {
    this.http.get("https://localhost:5001/api/members").subscribe({
      next: response => console.warn("RESPONSE", response),
      error: error => console.warn("ERROR", error),
      complete: () => {console.warn("COMPLETE")}, // complete automatically unsubs from subscribe
    });
  }
}
