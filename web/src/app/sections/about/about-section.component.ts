import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content.service';
import { SectionHeaderComponent } from '../../shared/section-header/section-header.component';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-about-section',
  standalone: true,
  imports: [SectionHeaderComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="quien-soy" class="bg-ivory py-20 sm:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <app-section-header
          badge="Tu maestra"
          [title]="about().sectionTitle"
          [subtitle]="about().sectionSubtitle"
        />

        <div class="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <!-- Portraits -->
          <div class="lg:col-span-5 space-y-6">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              @for (photo of about().photos; track photo.id; let idx = $index) {
                <figure class="clay-card overflow-hidden">
                  @if (photo.isPlaceholder) {
                    <div
                      class="aspect-[4/5] bg-gradient-to-br from-navy via-navy-soft to-navy-deep flex flex-col items-center justify-center p-8 text-center text-ivory"
                    >
                      <img
                        src="/brand/cello_blanco.png"
                        alt=""
                        aria-hidden="true"
                        class="w-14 h-14 object-contain opacity-90 mb-4"
                      />
                      <span class="clay-pill bg-navy-soft text-ivory border border-ivory/20 px-3.5 py-1 text-xs font-semibold">
                        Retrato {{ idx + 1 }} · Pendiente
                      </span>
                      <p class="mt-3 font-display text-lg font-semibold text-ivory">
                        {{ about().teacherName }}
                      </p>
                      <p class="mt-1 text-xs text-ivory/80 max-w-xs">
                        Coloca la foto en <code class="text-diapason-amber">assets/teacher/</code>
                      </p>
                    </div>
                  } @else {
                    <img
                      [src]="photo.src"
                      [alt]="photo.alt"
                      loading="lazy"
                      class="w-full aspect-[4/5] object-cover"
                    />
                  }
                  <figcaption class="px-5 py-3.5 text-xs font-semibold text-sage bg-ivory">
                    {{ photo.caption }}
                  </figcaption>
                </figure>
              }
            </div>
          </div>

          <!-- Modular Semblanza Blocks -->
          <div class="lg:col-span-7 space-y-6">
            <div class="clay-card-mist p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 class="font-display text-2xl font-bold text-navy">{{ about().teacherName }}</h3>
                <p class="mt-1 text-sm sm:text-base font-medium text-sage">{{ about().teacherRole }}</p>
              </div>
              <a
                [href]="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="clay-btn bg-navy text-ivory px-5 py-3 text-sm shrink-0"
              >
                <app-icon name="whatsapp" cssClass="w-4 h-4 text-diapason-amber" />
                <span>Platicar con Lucila</span>
              </a>
            </div>

            @for (block of about().blocks; track block.id) {
              <article class="clay-card clay-card-hover p-7 sm:p-8">
                <span class="inline-block text-xs font-bold uppercase tracking-wider text-sage mb-2">
                  {{ block.eyebrow }}
                </span>
                <h3 class="text-h3 font-bold text-navy">{{ block.title }}</h3>
                <div class="mt-3 space-y-3.5 text-body-fluid text-navy/85">
                  @for (paragraph of block.paragraphs; track paragraph) {
                    <p>{{ paragraph }}</p>
                  }
                </div>
                @if (block.bullets?.length) {
                  <ul class="mt-5 space-y-3">
                    @for (item of block.bullets; track item) {
                      <li class="flex items-start gap-3 rounded-2xl bg-mist/80 border border-sage/15 px-4 py-3 text-sm sm:text-base text-navy/90">
                        <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-soft text-sage">
                          <app-icon name="check" cssClass="w-3.5 h-3.5" />
                        </span>
                        <span>{{ item }}</span>
                      </li>
                    }
                  </ul>
                }
              </article>
            }
          </div>
        </div>

        <!-- Featured Philosophy Quote Banner -->
        <blockquote
          class="mt-12 clay-card-dark bg-gradient-to-br from-navy via-navy-deep to-navy text-ivory p-8 sm:p-10 lg:p-12 relative overflow-hidden border-2 border-diapason-amber/35"
        >
          <span
            aria-hidden="true"
            class="pointer-events-none select-none absolute -top-6 right-6 font-display text-[9rem] sm:text-[11rem] leading-none text-diapason-amber/10"
          >
            “
          </span>
          <div class="relative z-10 max-w-4xl mx-auto text-center">
            <div class="inline-flex items-center gap-2 clay-pill bg-navy-soft/80 border border-diapason-amber/35 px-4 py-1.5 text-diapason-amber mb-5">
              <app-icon name="heart" cssClass="w-4 h-4" />
              <span class="text-xs font-bold uppercase tracking-wider">Filosofía de enseñanza</span>
            </div>
            <p class="font-display text-xl sm:text-2xl lg:text-[1.85rem] font-semibold leading-snug text-ivory">
              “{{ about().quote }}”
            </p>
            <footer class="mt-5 flex items-center justify-center gap-3 text-sm sm:text-base font-semibold text-diapason-amber">
              <span class="h-px w-8 bg-diapason-amber/50" aria-hidden="true"></span>
              <span>{{ about().quoteAuthor }}</span>
              <span class="h-px w-8 bg-diapason-amber/50" aria-hidden="true"></span>
            </footer>
          </div>
        </blockquote>
      </div>
    </section>
  `,
})
export class AboutSectionComponent {
  private readonly content = inject(ContentService);

  readonly about = this.content.about;
  readonly whatsappUrl = this.content.getWhatsappUrl(
    '¡Hola Lucila! Vi tu semblanza en la página y me gustaría pedir informes sobre tus clases.'
  );
}
