import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NxWelcome } from './nx-welcome';
import {HttpClient} from "@angular/common/http";

@Component({
  imports: [NxWelcome, RouterModule],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  protected title = 'frontend';

  constructor(private http: HttpClient) {
    http.get('http://localhost:3000/api')
      .subscribe(x => {
        console.log(x)
      })
  }
}
