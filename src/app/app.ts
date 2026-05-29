import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppHeroComponent } from './components/hero/hero';
import { AppHeaderComponent } from "./components/header/header";
import { AppFooterComponent } from "./components/footer/footer";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AppHeaderComponent, AppHeroComponent, AppFooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('prueba-angular');
}
