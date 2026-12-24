import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../../core/services/content.service';
import { SocialLink } from '../../core/models/content.models';
import { IconComponent, IconName } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="bg-navy text-ivory border-t border-ivory/10">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          <!-- Brand -->
          <div>
            <img
              [src]="site().logoFullWhite"
              alt="Cello, cello y más cello"
              class="h-16 w-auto object-contain mb-4"
              width="210"
              height="64"
            />
            <p class="text-sm text-ivory/85 leading-relaxed max-w-xs">
              Escuela de violonchelo y educación musical temprana (método Mago Diapasón), dirigida por
              <strong class="text-ivory font-semibold">{{ site().teacherName }}</strong> en CDMX (Narvarte) y Tlaxcala.
            </p>
          </div>

          <!-- Quick Links -->
          <div>
            <h3 class="font-display text-lg font-semibold text-ivory mb-4">Navegación</h3>
            <ul class="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              @for (item of site().navItems; track item.id) {
                <li>
                  <a
                    [href]="'/' + item.href"
                    class="text-ivory/85 hover:text-diapason-amber transition-colors"
                  >
                    {{ item.label }}
                  </a>
                </li>
              }
              <li>
                <a
                  routerLink="/privacidad"
                  class="text-ivory/85 hover:text-diapason-amber transition-colors"
                >
                  Aviso de Privacidad
                </a>
              </li>
            </ul>
          </div>

          <!-- Contact & Social -->
          <div>
            <h3 class="font-display text-lg font-semibold text-ivory mb-4">Contacto y redes</h3>
            <div class="space-y-3 text-sm">
              <a
                [href]="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="clay-btn bg-diapason-amber text-navy px-5 py-2.5 text-sm"
              >
                <app-icon name="whatsapp" cssClass="w-4 h-4" />
                <span>WhatsApp {{ site().whatsappNumber }}</span>
              </a>

              <div class="pt-2 space-y-2">
                @for (social of site().socialLinks; track social.id) {
                  <a
                    [href]="social.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center gap-2 text-ivory/85 hover:text-diapason-amber transition-colors"
                  >
                    <app-icon [name]="getSocialIcon(social.platform)" cssClass="w-4 h-4" />
                    <span>{{ social.handle }}</span>
                  </a>
                }
              </div>
            </div>
          </div>
        </div>

        <div class="mt-12 pt-6 border-t border-ivory/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/75">
          <p>© {{ year }} {{ site().brandName }} · Todos los derechos reservados.</p>
          <a routerLink="/privacidad" class="hover:text-diapason-amber transition-colors underline underline-offset-4">
            Aviso de Privacidad
          </a>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  private readonly content = inject(ContentService);

  readonly site = this.content.site;
  readonly whatsappUrl = this.content.getWhatsappUrl();
  readonly year = new Date().getFullYear();

  getSocialIcon(platform: SocialLink['platform']): IconName {
    switch (platform) {
      case 'facebook':
        return 'facebook';
      case 'whatsapp':
        return 'whatsapp';
      default:
        return 'instagram';
    }
  }
}
