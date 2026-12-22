import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ContentService } from '../../core/services/content.service';
import { SectionHeaderComponent } from '../../shared/section-header/section-header.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { LightboxComponent } from '../../shared/lightbox/lightbox.component';
import { YoutubeFacadeComponent } from '../../shared/youtube-facade/youtube-facade.component';

@Component({
  selector: 'app-gallery-section',
  standalone: true,
  imports: [SectionHeaderComponent, IconComponent, LightboxComponent, YoutubeFacadeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="galeria" class="bg-ivory py-20 sm:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <app-section-header
          badge="Galería"
          title="Fotos y videos de nuestra comunidad"
          subtitle="Asómate a nuestras clases, recitales y momentos musicales con alumnos y tu maestra"
        />

        <!-- 1. Photo Carousel (10 Photos) -->
        <div class="mt-14">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 class="text-h3 font-bold text-navy">Galería de fotografías</h3>
              <p class="text-sm text-sage">
                Explora las {{ photos().length }} imágenes del carrusel o haz clic para ampliarlas.
              </p>
            </div>
            <div class="flex items-center gap-2">
              <button
                type="button"
                (click)="prevSlide()"
                class="clay-btn bg-mist text-navy border border-navy/10 p-3 cursor-pointer"
                aria-label="Fotografía anterior"
              >
                <app-icon name="chevron-left" cssClass="w-5 h-5" />
              </button>
              <span class="px-3 text-sm font-bold text-navy tabular-nums">
                {{ currentSlide() + 1 }} / {{ photos().length }}
              </span>
              <button
                type="button"
                (click)="nextSlide()"
                class="clay-btn bg-navy text-ivory p-3 cursor-pointer"
                aria-label="Fotografía siguiente"
              >
                <app-icon name="chevron-right" cssClass="w-5 h-5" />
              </button>
            </div>
          </div>

          <!-- Active Slide -->
          @if (activePhoto(); as photo) {
            <div class="clay-card overflow-hidden">
              <button
                type="button"
                (click)="openLightbox(currentSlide())"
                class="group relative block w-full aspect-[16/10] sm:aspect-[16/9] max-h-[520px] bg-navy overflow-hidden cursor-pointer text-left"
                [attr.aria-label]="'Ampliar foto: ' + photo.caption"
              >
                @if (photo.isPlaceholder) {
                  <div class="w-full h-full bg-gradient-to-br from-navy via-navy-soft to-navy-deep flex flex-col items-center justify-center p-8 text-center text-ivory">
                    <img
                      src="/brand/cello_blanco.png"
                      alt=""
                      aria-hidden="true"
                      class="w-16 h-16 object-contain opacity-90 mb-4"
                    />
                    <span class="clay-pill bg-diapason-amber text-navy px-4 py-1 text-xs font-bold uppercase">
                      Foto {{ currentSlide() + 1 }} de {{ photos().length }} · {{ photo.category }}
                    </span>
                    <p class="mt-4 font-display text-xl sm:text-2xl font-semibold text-ivory max-w-xl">
                      {{ photo.caption }}
                    </p>
                    <p class="mt-2 text-xs sm:text-sm text-ivory/80">
                      Espacio listo para fotografía real en <code class="text-diapason-amber">assets/gallery/</code>
                    </p>
                  </div>
                } @else {
                  <img
                    [src]="photo.src"
                    [alt]="photo.alt"
                    class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                }

                <span class="absolute bottom-4 right-4 clay-pill bg-navy/90 text-ivory border border-ivory/20 px-4 py-2 text-xs font-semibold">
                  <app-icon name="zoom-in" cssClass="w-4 h-4 text-diapason-amber" />
                  <span>Ver ampliada</span>
                </span>
              </button>

              <div class="px-6 py-4 bg-ivory flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p class="text-sm sm:text-base font-medium text-navy">{{ photo.caption }}</p>
                <span class="clay-pill bg-sage-soft text-sage px-3 py-1 text-xs font-bold shrink-0">
                  {{ photo.category }}
                </span>
              </div>
            </div>
          }

          <!-- Thumbnail / Indicator strip (10 slots) -->
          <div
            class="mt-5 grid grid-cols-5 sm:grid-cols-10 gap-2.5"
            role="tablist"
            aria-label="Seleccionar fotografía del carrusel"
          >
            @for (photo of photos(); track photo.id; let i = $index) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="currentSlide() === i"
                [attr.aria-label]="'Ver fotografía ' + (i + 1) + ': ' + photo.category"
                (click)="goToSlide(i)"
                class="relative aspect-[4/3] rounded-xl overflow-hidden transition-all cursor-pointer border-2"
                [class]="
                  currentSlide() === i
                    ? 'border-diapason-amber ring-2 ring-diapason-amber/40 scale-[1.03]'
                    : 'border-navy/10 opacity-75 hover:opacity-100'
                "
              >
                @if (photo.isPlaceholder) {
                  <div class="w-full h-full bg-navy flex items-center justify-center text-xs font-bold text-ivory">
                    {{ i + 1 }}
                  </div>
                } @else {
                  <img
                    [src]="photo.thumbSrc"
                    [alt]="photo.alt"
                    loading="lazy"
                    class="w-full h-full object-cover"
                  />
                }
              </button>
            }
          </div>
        </div>

        <!-- 2. Video Tabs (Alumnos [3] & Tu maestra [4]) -->
        <div class="mt-20">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <h3 class="text-h3 font-bold text-navy">Videos en YouTube</h3>
              <p class="mt-1 text-sm sm:text-base text-sage">
                Escucha cómo suenan nuestras clases y presentaciones. Los videos se cargan solo al reproducir.
              </p>
            </div>

            <div
              class="inline-flex rounded-full bg-mist p-1.5 border border-navy/10 self-start md:self-auto"
              role="tablist"
              aria-label="Categorías de videos"
            >
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="activeVideoTab() === 'alumnos'"
                (click)="activeVideoTab.set('alumnos')"
                class="px-5 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer"
                [class]="
                  activeVideoTab() === 'alumnos'
                    ? 'bg-navy text-ivory shadow-md'
                    : 'text-navy/80 hover:text-navy'
                "
              >
                Alumnos ({{ studentVideos().length }})
              </button>
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="activeVideoTab() === 'maestra'"
                (click)="activeVideoTab.set('maestra')"
                class="px-5 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer"
                [class]="
                  activeVideoTab() === 'maestra'
                    ? 'bg-navy text-ivory shadow-md'
                    : 'text-navy/80 hover:text-navy'
                "
              >
                Tu maestra ({{ teacherVideos().length }})
              </button>
            </div>
          </div>

          <div
            class="grid grid-cols-1 md:grid-cols-2 gap-6"
            [class.lg:grid-cols-3]="activeVideoTab() === 'alumnos'"
            [class.lg:grid-cols-2]="activeVideoTab() === 'maestra'"
          >
            @for (video of visibleVideos(); track video.id) {
              <app-youtube-facade [video]="video" />
            }
          </div>
        </div>
      </div>

      <!-- Accessible Lightbox Modal -->
      <app-lightbox
        [photo]="lightboxPhoto()"
        [currentIndex]="lightboxIndex() ?? 0"
        [total]="photos().length"
        (closed)="closeLightbox()"
        (previous)="prevLightbox()"
        (next)="nextLightbox()"
      />
    </section>
  `,
})
export class GallerySectionComponent {
  private readonly content = inject(ContentService);

  readonly photos = this.content.galleryPhotos;
  readonly videos = this.content.galleryVideos;

  readonly currentSlide = signal(0);
  readonly lightboxIndex = signal<number | null>(null);
  readonly activeVideoTab = signal<'alumnos' | 'maestra'>('alumnos');

  readonly activePhoto = computed(() => this.photos()[this.currentSlide()] ?? null);
  readonly lightboxPhoto = computed(() => {
    const idx = this.lightboxIndex();
    return idx === null ? null : (this.photos()[idx] ?? null);
  });

  readonly studentVideos = computed(() =>
    this.videos().filter((v) => v.category === 'alumnos')
  );
  readonly teacherVideos = computed(() =>
    this.videos().filter((v) => v.category === 'maestra')
  );
  readonly visibleVideos = computed(() =>
    this.activeVideoTab() === 'alumnos' ? this.studentVideos() : this.teacherVideos()
  );

  goToSlide(index: number): void {
    this.currentSlide.set(index);
  }

  prevSlide(): void {
    const total = this.photos().length;
    this.currentSlide.update((i) => (i - 1 + total) % total);
  }

  nextSlide(): void {
    const total = this.photos().length;
    this.currentSlide.update((i) => (i + 1) % total);
  }

  openLightbox(index: number): void {
    this.lightboxIndex.set(index);
  }

  closeLightbox(): void {
    this.lightboxIndex.set(null);
  }

  prevLightbox(): void {
    const total = this.photos().length;
    this.lightboxIndex.update((i) => (i === null ? 0 : (i - 1 + total) % total));
  }

  nextLightbox(): void {
    const total = this.photos().length;
    this.lightboxIndex.update((i) => (i === null ? 0 : (i + 1) % total));
  }
}
