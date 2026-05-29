import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class AppHeroComponent {
  readonly title = signal('Listado  de paises');
  readonly topics = signal(['signals', 'computed', '@if', '@for', '@switch', 'pipes']);
  readonly subtitle = computed(() => `Temas activos: ${this.topics().length}`);
  readonly viewMode = signal<'lista' | 'resumen'>('lista');

  toggleMode(): void {
    this.viewMode.update((m) => (m === 'lista' ? 'resumen' : 'lista'));
  }
}
