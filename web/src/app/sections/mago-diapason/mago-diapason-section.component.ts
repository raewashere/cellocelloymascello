import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content.service';
import { SectionHeaderComponent } from '../../shared/section-header/section-header.component';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-mago-diapason-section',
  standalone: true,
  imports: [SectionHeaderComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="mago-diapason"
      class="relative overflow-hidden bg-gradient-to-b from-diapason-green via-diapason-green to-[#0b350c] text-ivory py-20 sm:py-24"
    >
      <!-- Decorative soft circles -->
      <div
        class="pointer-events-none absolute -top-24 left-10 h-72 w-72 rounded-full bg-diapason-green-light/45 blur-3xl"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute -bottom-24 right-10 h-80 w-80 rounded-full bg-diapason-amber/15 blur-3xl"
        aria-hidden="true"
      ></div>

      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <app-section-header
          [badge]="mago().badge"
          [title]="mago().title"
          [subtitle]="mago().subtitle"
          tone="diapason"
        />

        <p class="mt-6 text-center text-body-fluid text-ivory/90 max-w-3xl mx-auto">
          {{ mago().intro }}
        </p>

        <!-- Age Stages (Clay Cream Cards with #104911 text for high contrast) -->
        <div class="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          @for (stage of mago().stages; track stage.age) {
            <article class="clay-card-cream p-7 sm:p-8 text-diapason-green">
              <span class="clay-pill bg-diapason-amber text-diapason-green px-4 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-wide">
                <app-icon name="sparkles" cssClass="w-4 h-4" />
                <span>{{ stage.age }}</span>
              </span>
              <h3 class="mt-4 text-h3 font-bold text-diapason-green">
                {{ stage.title }}
              </h3>
              <p class="mt-3 text-base text-diapason-green/90 leading-relaxed text-justify hyphens-auto">
                {{ stage.description }}
              </p>
            </article>
          }
        </div>

        <!-- Benefits + Official External Links -->
        <div class="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div class="lg:col-span-7 clay-card-dark bg-diapason-green-light/55 p-7 sm:p-8">
            <h3 class="font-display text-xl sm:text-2xl font-bold text-diapason-amber">
              ¿Por qué las familias eligen Mago Diapasón?
            </h3>
            <ul class="mt-5 space-y-3.5 text-ivory/95 text-sm sm:text-base">
              @for (benefit of mago().benefits; track benefit) {
                <li class="flex items-start gap-3">
                  <span class="mt-0.5 w-6 h-6 rounded-full bg-diapason-amber text-diapason-green flex items-center justify-center shrink-0">
                    <app-icon name="check" cssClass="w-3.5 h-3.5" />
                  </span>
                  <span>{{ benefit }}</span>
                </li>
              }
            </ul>
          </div>

          <div class="lg:col-span-5 clay-card-dark bg-diapason-green-light/55 p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <h3 class="font-display text-xl font-bold text-ivory">
                Información oficial y contacto
              </h3>
              <p class="mt-2 text-sm text-ivory/85 leading-relaxed text-justify hyphens-auto">
                {{ mago().creatorNote }}
              </p>
            </div>

            <div class="space-y-3">
              <!-- High-contrast #104911 text on #F9A620 (4.68:1 AA) -->
              <a
                [href]="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="clay-btn w-full bg-diapason-amber text-diapason-green px-6 py-3.5 text-sm sm:text-base"
              >
                <app-icon name="whatsapp" cssClass="w-5 h-5" />
                <span>Informes de Mago Diapasón</span>
              </a>

              <a
                [href]="mago().methodUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="clay-btn w-full bg-diapason-cream text-diapason-green px-5 py-3 text-sm"
              >
                <span>Conocer el método oficial</span>
                <app-icon name="external-link" cssClass="w-4 h-4" />
              </a>

              <a
                [href]="mago().teacherProfileUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="clay-btn w-full bg-transparent border border-ivory/35 text-ivory hover:bg-ivory/10 px-5 py-3 text-sm"
              >
                <span>Perfil docente de Lucila en Mago Diapasón</span>
                <app-icon name="external-link" cssClass="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class MagoDiapasonSectionComponent {
  private readonly content = inject(ContentService);

  readonly mago = this.content.magoDiapason;
  readonly whatsappUrl = this.content.getWhatsappUrl(this.mago().whatsappText);
}
