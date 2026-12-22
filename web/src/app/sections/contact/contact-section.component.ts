import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content.service';
import { SectionHeaderComponent } from '../../shared/section-header/section-header.component';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [SectionHeaderComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contacto" class="bg-mist py-20 sm:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <app-section-header
          badge="Contacto y Redes"
          title="¿Listo para comenzar tu camino musical?"
          subtitle="Escríbenos directamente por WhatsApp para cotizar, resolver dudas o agendar tu primera clase"
        />

        <div class="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <!-- Primary WhatsApp CTA Card -->
          <div class="lg:col-span-7 clay-card-dark bg-navy text-ivory p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <span class="clay-pill bg-navy-soft text-ivory border border-ivory/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wide">
                Respuesta directa con Lucila García
              </span>
              <h3 class="mt-5 font-display text-2xl sm:text-3xl font-bold text-ivory leading-tight">
                Agenda tus clases de Violonchelo o Mago Diapasón por WhatsApp
              </h3>
              <p class="mt-3 text-base text-ivory/85 leading-relaxed">
                Cuéntanos la edad del estudiante, la sede de tu preferencia (CDMX Narvarte o Tlaxcala)
                y si buscan clases de violonchelo o educación musical temprana.
              </p>
            </div>

            <div class="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a
                [href]="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="clay-btn bg-diapason-amber text-navy px-7 py-4 text-base"
              >
                <app-icon name="whatsapp" cssClass="w-5 h-5" />
                <span>Enviar WhatsApp ({{ site().whatsappNumber }})</span>
              </a>
            </div>
          </div>

          <!-- Instagram Community Cards -->
          <div class="lg:col-span-5 flex flex-col gap-5">
            @for (social of site().socialLinks; track social.id) {
              <a
                [href]="social.url"
                target="_blank"
                rel="noopener noreferrer"
                class="clay-card clay-card-hover p-6 flex items-start gap-4 flex-1"
              >
                <div
                  class="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-md"
                  [class]="
                    social.id === 'ig-mago'
                      ? 'bg-diapason-green text-ivory'
                      : 'bg-navy text-ivory'
                  "
                >
                  <app-icon name="instagram" cssClass="w-6 h-6" />
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-bold uppercase tracking-wider text-sage">
                      {{ social.label }}
                    </span>
                    <app-icon name="external-link" cssClass="w-4 h-4 text-sage shrink-0" />
                  </div>
                  <p class="mt-1 font-display text-lg font-bold text-navy truncate">
                    {{ social.handle }}
                  </p>
                  <p class="mt-1 text-sm text-navy/80 leading-relaxed">
                    {{ social.description }}
                  </p>
                </div>
              </a>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactSectionComponent {
  private readonly content = inject(ContentService);

  readonly site = this.content.site;
  readonly whatsappUrl = this.content.getWhatsappUrl();
}
