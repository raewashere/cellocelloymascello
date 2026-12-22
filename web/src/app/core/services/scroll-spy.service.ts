import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class ScrollSpyService {
  private readonly platformId = inject(PLATFORM_ID);
  private observer: IntersectionObserver | null = null;
  private readonly _activeSection = signal<string>('inicio');
  readonly activeSection = this._activeSection.asReadonly();

  observe(sectionIds: string[]): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.disconnect();

    this.observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          this._activeSection.set(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    for (const id of sectionIds) {
      const element = document.getElementById(id);
      if (element) {
        this.observer.observe(element);
      }
    }
  }

  setActive(id: string): void {
    this._activeSection.set(id);
  }

  disconnect(): void {
    this.observer?.disconnect();
    this.observer = null;
  }
}
