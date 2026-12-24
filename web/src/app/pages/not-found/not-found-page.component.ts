import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { ContentService } from '../../core/services/content.service';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-not-found-page',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="bg-navy text-ivory py-24 sm:py-32">
      <div class="mx-auto max-w-2xl px-4 sm:px-6 text-center">
        <div class="clay-card-dark bg-navy-soft/50 p-10 sm:p-12">
          <img
            [src]="site().logoMarkWhite"
            alt=""
            aria-hidden="true"
            class="mx-auto w-20 h-20 object-contain mb-6"
          />
          <span class="clay-pill bg-diapason-amber text-navy px-4 py-1 text-xs font-bold uppercase">
            Error 404
          </span>
          <h1 class="mt-5 text-h2 font-bold text-ivory">
            Esta nota no está en la partitura
          </h1>
          <p class="mt-3 text-base text-ivory/85 leading-relaxed">
            La página que buscas no existe o cambió de lugar. Puedes regresar al inicio o escribirnos
            directamente por WhatsApp.
          </p>

          <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              routerLink="/"
              class="clay-btn w-full sm:w-auto bg-diapason-amber text-navy px-6 py-3.5 text-sm sm:text-base"
            >
              Volver al inicio
            </a>
            <a
              [href]="whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="clay-btn w-full sm:w-auto bg-navy text-ivory border border-ivory/25 px-6 py-3.5 text-sm sm:text-base"
            >
              <app-icon name="whatsapp" cssClass="w-4 h-4 text-diapason-amber" />
              <span>Escribir por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class NotFoundPageComponent {
  private readonly seo = inject(SeoService);
  private readonly content = inject(ContentService);

  readonly site = this.content.site;
  readonly whatsappUrl = this.content.getWhatsappUrl();

  constructor() {
    this.seo.update(
      'Página no encontrada | Cello, cello y más cello',
      'La página solicitada no existe en Cello, cello y más cello.',
      { canonicalPath: '/404', robots: 'noindex, nofollow' }
    );
  }
}
