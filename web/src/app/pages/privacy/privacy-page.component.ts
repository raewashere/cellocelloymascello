import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-privacy-page',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="bg-ivory py-16 sm:py-24">
      <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <a
          routerLink="/"
          class="inline-flex items-center gap-2 text-sm font-bold text-sage hover:text-navy transition-colors mb-8"
        >
          ← Volver al inicio
        </a>

        <article class="clay-card p-8 sm:p-10 space-y-6 text-navy/90 text-justify hyphens-auto">
          <div>
            <span class="clay-pill bg-sage-soft text-sage px-3.5 py-1 text-xs font-bold uppercase">
              Privacidad
            </span>
            <h1 class="mt-4 text-h2 font-bold text-navy">Aviso de Privacidad</h1>
            <p class="mt-2 text-sm text-sage">Última actualización: diciembre 2026</p>
          </div>

          <p class="leading-relaxed">
            <strong>Cello, cello y más cello</strong>, proyecto educativo dirigido por
            <strong>{{ site().teacherName }}</strong> con sedes en Ciudad de México (zona Narvarte) y
            Tlaxcala, Tlaxcala, es responsable del tratamiento y protección de los datos personales que
            nos proporciones voluntariamente al comunicarte con nosotros.
          </p>

          <div class="space-y-2">
            <h2 class="font-display text-xl font-bold text-navy">1. Datos personales que recabamos</h2>
            <p class="leading-relaxed">
              Este sitio web no cuenta con formularios de registro ni almacena bases de datos de usuarios.
              Los únicos datos que podrías compartir son aquellos que nos envías voluntariamente vía
              WhatsApp, Instagram o Facebook (como nombre, teléfono, edad aproximada del estudiante y sede de interés).
            </p>
          </div>

          <div class="space-y-2">
            <h2 class="font-display text-xl font-bold text-navy">2. Finalidad del tratamiento</h2>
            <p class="leading-relaxed">
              Tus datos se utilizan exclusivamente para responder dudas sobre clases de violonchelo y
              educación musical temprana (método Mago Diapasón), compartir costos, disponibilidad de
              horarios y coordinar clases presenciales. Nunca vendemos ni compartimos tus datos con terceros.
            </p>
          </div>

          <div class="space-y-2">
            <h2 class="font-display text-xl font-bold text-navy">3. Enlaces externos y videos</h2>
            <p class="leading-relaxed">
              Nuestro sitio enlaza a servicios de terceros como WhatsApp, Instagram, Facebook, Google Maps,
              Mago Diapasón y YouTube (modo sin cookies hasta que decidas reproducir un video). Cada
              plataforma se rige por su propia política de privacidad.
            </p>
          </div>

          <div class="space-y-2">
            <h2 class="font-display text-xl font-bold text-navy">4. Derechos ARCO y contacto</h2>
            <p class="leading-relaxed">
              En cualquier momento puedes solicitar el acceso, rectificación, cancelación u oposición al
              uso de tus datos personales escribiéndonos directamente al WhatsApp
              <strong>{{ site().whatsappNumber }}</strong>.
            </p>
          </div>
        </article>
      </div>
    </section>
  `,
})
export class PrivacyPageComponent {
  private readonly seo = inject(SeoService);
  private readonly content = inject(ContentService);

  readonly site = this.content.site;

  constructor() {
    this.seo.update(
      'Aviso de Privacidad | Cello, cello y más cello',
      'Aviso de privacidad de la escuela de música Cello, cello y más cello en CDMX y Tlaxcala.',
      { canonicalPath: '/privacidad', robots: 'index, follow' }
    );
  }
}
