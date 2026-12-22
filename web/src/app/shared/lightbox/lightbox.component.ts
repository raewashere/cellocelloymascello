import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  PLATFORM_ID,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { GalleryPhoto } from '../../core/models/content.models';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-lightbox',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (photo(); as current) {
      <div
        class="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/92 backdrop-blur-sm p-4 sm:p-6"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="current.alt"
        (click)="closed.emit()"
      >
        <div
          class="relative w-full max-w-4xl clay-card-dark bg-navy p-4 sm:p-6 text-ivory"
          (click)="$event.stopPropagation()"
        >
          <div class="flex items-center justify-between gap-4 mb-4">
            <span class="clay-pill bg-navy-soft text-ivory px-3.5 py-1 text-xs font-semibold">
              {{ currentIndex() + 1 }} / {{ total() }} · {{ current.category }}
            </span>
            <button
              type="button"
              (click)="closed.emit()"
              class="clay-btn bg-diapason-amber text-navy p-2.5 cursor-pointer"
              aria-label="Cerrar vista ampliada"
            >
              <app-icon name="close" cssClass="w-5 h-5" />
            </button>
          </div>

          <div class="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-navy-deep flex items-center justify-center">
            @if (current.isPlaceholder) {
              <div class="flex flex-col items-center justify-center text-center p-8 max-w-md">
                <img
                  src="/brand/cello_blanco.png"
                  alt=""
                  aria-hidden="true"
                  class="w-16 h-16 object-contain opacity-85 mb-4"
                />
                <p class="font-display text-xl font-semibold text-ivory">
                  Fotografía {{ currentIndex() + 1 }} lista para integrarse
                </p>
                <p class="mt-2 text-sm text-ivory/80">
                  Coloca el archivo en <code class="text-diapason-amber">assets/gallery/</code> para mostrar la imagen real aquí.
                </p>
              </div>
            } @else {
              <img
                [src]="current.src"
                [alt]="current.alt"
                class="w-full h-full object-contain"
              />
            }
          </div>

          <div class="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p class="text-sm sm:text-base text-ivory/90">{{ current.caption }}</p>
            <div class="flex items-center gap-2 shrink-0">
              <button
                type="button"
                (click)="previous.emit()"
                class="clay-btn bg-navy-soft text-ivory px-4 py-2 text-sm cursor-pointer"
                aria-label="Foto anterior"
              >
                <app-icon name="chevron-left" cssClass="w-4 h-4" />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                (click)="next.emit()"
                class="clay-btn bg-diapason-amber text-navy px-4 py-2 text-sm cursor-pointer"
                aria-label="Foto siguiente"
              >
                <span>Siguiente</span>
                <app-icon name="chevron-right" cssClass="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class LightboxComponent {
  private readonly platformId = inject(PLATFORM_ID);

  readonly photo = input<GalleryPhoto | null>(null);
  readonly currentIndex = input<number>(0);
  readonly total = input<number>(0);

  readonly closed = output<void>();
  readonly previous = output<void>();
  readonly next = output<void>();

  constructor() {
    effect(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }
      document.body.style.overflow = this.photo() ? 'hidden' : '';
    });
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!this.photo()) {
      return;
    }
    if (event.key === 'Escape') {
      this.closed.emit();
    } else if (event.key === 'ArrowLeft') {
      this.previous.emit();
    } else if (event.key === 'ArrowRight') {
      this.next.emit();
    }
  }
}
