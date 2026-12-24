import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content.service';
import { SectionHeaderComponent } from '../../shared/section-header/section-header.component';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-locations-section',
  standalone: true,
  imports: [SectionHeaderComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="ubicacion" class="bg-ivory py-20 sm:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <app-section-header
          badge="Ubicación"
          title="Dos sedes para acompañarte de cerca"
          subtitle="Clases de violonchelo en Ciudad de México (zona Narvarte) y ambos programas (Violonchelo y Mago Diapasón) en Tlaxcala"
        />

        <div class="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
          @for (campus of locations(); track campus.id) {
            <article class="clay-card clay-card-hover p-8 flex flex-col justify-between">
              <div>
                <div class="flex items-center gap-3 mb-5">
                  <div class="w-12 h-12 rounded-2xl bg-navy text-diapason-amber flex items-center justify-center shadow-md shrink-0">
                    <app-icon name="map-pin" cssClass="w-6 h-6" />
                  </div>
                  <div>
                    <h3 class="text-h3 font-bold text-navy">{{ campus.name }}</h3>
                    <p class="text-sm font-semibold text-sage">{{ campus.city }} · {{ campus.zone }}</p>
                  </div>
                </div>

                <p class="text-body-fluid text-navy/85 text-justify hyphens-auto">
                  {{ campus.description }}
                </p>

                <ul class="mt-5 space-y-2.5 text-sm text-navy/90">
                  @for (prog of campus.programsAvailable; track prog) {
                    <li class="flex items-start gap-2.5">
                      <app-icon name="check" cssClass="w-4 h-4 text-sage mt-0.5 shrink-0" />
                      <span>{{ prog }}</span>
                    </li>
                  }
                </ul>
              </div>

              <div class="mt-8 pt-6 border-t border-navy/10 flex flex-col sm:flex-row gap-3">
                <a
                  [href]="campus.mapsUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="clay-btn flex-1 bg-navy text-ivory px-5 py-3.5 text-sm"
                >
                  <app-icon name="map-pin" cssClass="w-4 h-4 text-diapason-amber" />
                  <span>Abrir en Google Maps</span>
                </a>
                <a
                  [href]="getWhatsapp(campus.whatsappText)"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="clay-btn flex-1 bg-sage text-ivory px-5 py-3.5 text-sm"
                >
                  <app-icon name="whatsapp" cssClass="w-4 h-4" />
                  <span>Horarios de sede</span>
                </a>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class LocationsSectionComponent {
  private readonly content = inject(ContentService);

  readonly locations = this.content.locations;

  getWhatsapp(text: string): string {
    return this.content.getWhatsappUrl(text);
  }
}
