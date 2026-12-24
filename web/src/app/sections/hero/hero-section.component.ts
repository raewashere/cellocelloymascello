import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content.service';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="inicio"
      class="relative overflow-hidden bg-gradient-to-b from-navy via-navy to-navy-deep text-ivory"
    >
      <!-- Decorative clay blobs -->
      <div
        class="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-navy-soft/45 blur-3xl"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute bottom-10 -left-20 h-72 w-72 rounded-full bg-sage/25 blur-3xl"
        aria-hidden="true"
      ></div>

      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-24">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <!-- Left column -->
          <div class="lg:col-span-7 text-center lg:text-left">
            <span class="clay-pill bg-navy-soft text-ivory border border-ivory/15 px-4 py-1.5 text-xs sm:text-sm font-semibold mb-6">
              <app-icon name="sparkles" cssClass="w-4 h-4 text-diapason-amber" />
              <span>CDMX (Narvarte) · Tlaxcala</span>
            </span>

            <h1 class="text-hero font-bold tracking-tight text-ivory">
              Clases de violonchelo y Mago Diapasón: música cercana y a tu propio ritmo
            </h1>

            <p class="mt-5 text-body-fluid text-ivory/90 max-w-2xl mx-auto lg:mx-0">
              Escuela especializada en <strong class="text-ivory font-semibold">violonchelo</strong>
              (desde iniciación hasta preparación profesional y clases recreativas para adultos) y
              educación musical temprana con el método
              <strong class="text-diapason-amber font-semibold">Mago Diapasón</strong> desde 1 año de edad.
            </p>

            <div class="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                [href]="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="clay-btn w-full sm:w-auto bg-diapason-amber text-navy px-7 py-4 text-base"
              >
                <app-icon name="whatsapp" cssClass="w-5 h-5" />
                <span>Agendar o pedir informes</span>
              </a>

              <a
                href="#mago-diapason"
                class="clay-btn w-full sm:w-auto bg-navy-soft text-ivory border border-ivory/20 px-7 py-4 text-base"
              >
                <app-icon name="music" cssClass="w-5 h-5 text-diapason-amber" />
                <span>Conocer Mago Diapasón</span>
              </a>
            </div>
          </div>

          <!-- Right column: Brand showcase on mandatory #183059 background -->
          <div class="lg:col-span-5 flex justify-center">
            <div class="clay-card-dark bg-navy p-8 sm:p-10 w-full max-w-md text-center animate-float">
              <img
                [src]="site().logoFullWhite"
                alt="Logotipo oficial de Cello, cello y más cello"
                class="mx-auto w-full max-w-[300px] h-auto object-contain"
                width="300"
                height="135"
              />
              <div class="mt-6 pt-5 border-t border-ivory/15 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
                <span class="rounded-full bg-navy-soft px-3.5 py-1.5 text-ivory">Violonchelo</span>
                <span class="rounded-full bg-diapason-green px-3.5 py-1.5 text-ivory">Mago Diapasón</span>
                <span class="rounded-full bg-sage px-3.5 py-1.5 text-ivory">Todas las edades</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 3 Highlights strip -->
        <div class="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          @for (item of site().heroHighlights; track item.title) {
            <div class="clay-card-dark bg-navy-soft/55 p-6 flex items-start gap-4">
              <div class="w-11 h-11 rounded-2xl bg-diapason-amber text-navy flex items-center justify-center shrink-0 shadow-md">
                @if (item.icon === 'cello') {
                  <img
                    [src]="site().logoMarkWhite"
                    alt=""
                    aria-hidden="true"
                    class="w-6 h-6 object-contain brightness-0"
                  />
                } @else if (item.icon === 'music') {
                  <app-icon name="music" cssClass="w-5 h-5" />
                } @else {
                  <app-icon name="map-pin" cssClass="w-5 h-5" />
                }
              </div>
              <div>
                <h2 class="font-display text-lg font-semibold text-ivory leading-snug">
                  {{ item.title }}
                </h2>
                <p class="mt-1 text-sm text-ivory/85 leading-relaxed">
                  {{ item.subtitle }}
                </p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Programs overview strip -->
    <section class="bg-mist py-16 sm:py-20" aria-label="Programas de la academia">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          @for (program of site().programs; track program.id) {
            <article class="clay-card clay-card-hover p-7 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-2 mb-4">
                  <span
                    class="clay-pill px-3.5 py-1 text-xs font-bold uppercase tracking-wide"
                    [class]="
                      program.theme === 'diapason'
                        ? 'bg-diapason-green text-ivory'
                        : program.theme === 'sage'
                          ? 'bg-sage text-ivory'
                          : 'bg-navy text-ivory'
                    "
                  >
                    {{ program.badge }}
                  </span>
                  <span class="text-xs font-semibold text-sage">{{ program.ageRange }}</span>
                </div>

                <h3 class="text-h3 font-bold text-navy">{{ program.title }}</h3>
                <p class="mt-3 text-sm sm:text-base text-navy/85 leading-relaxed text-justify hyphens-auto">
                  {{ program.description }}
                </p>

                <ul class="mt-5 space-y-2.5 text-sm text-navy/90">
                  @for (point of program.points; track point) {
                    <li class="flex items-start gap-2.5">
                      <app-icon name="check" cssClass="w-4 h-4 text-sage mt-0.5 shrink-0" />
                      <span>{{ point }}</span>
                    </li>
                  }
                </ul>
              </div>

              <div class="mt-7 pt-5 border-t border-navy/10">
                <a
                  [href]="getProgramWhatsapp(program.whatsappText)"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="clay-btn w-full py-3 px-5 text-sm"
                  [class]="
                    program.theme === 'diapason'
                      ? 'bg-diapason-amber text-diapason-green'
                      : program.theme === 'sage'
                        ? 'bg-sage text-ivory'
                        : 'bg-navy text-ivory'
                  "
                >
                  <app-icon name="whatsapp" cssClass="w-4 h-4" />
                  <span>Pedir informes</span>
                </a>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class HeroSectionComponent {
  private readonly content = inject(ContentService);

  readonly site = this.content.site;
  readonly whatsappUrl = this.content.getWhatsappUrl();

  getProgramWhatsapp(text: string): string {
    return this.content.getWhatsappUrl(text);
  }
}
