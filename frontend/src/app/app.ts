import { Component } from '@angular/core';
import { FrutasComponent } from './frutas/frutas';
import { provideRouter, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FrutasComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {}
