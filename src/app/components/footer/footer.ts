import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class AppFooterComponent {
  readonly title = signal('Josué Abad');

}