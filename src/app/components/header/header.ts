import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [RouterLink, UpperCasePipe, RouterLinkActive],
  templateUrl: './header.html',
})
export class AppHeaderComponent {
  readonly brand = signal('Programación y Plataformas Web');
  readonly brand2 = signal('Evaluación Web');
  readonly brand3 = signal('Josué Patricio Abad Arcentales');
  readonly brand4 = signal('Computación');
  readonly brand5 = signal('GitHub');
}
