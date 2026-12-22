import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../../core/services/content.service';
import { ScrollSpyService } from '../../core/services/scroll-spy.service';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="sticky top-0 z-40 bg-navy text-ivory border-b border-ivory/10 shadow-md">
      <nav
        class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4"
        aria-label="Navegación principal"
      >
        <a
          routerLink="/"
          fragment="inicio"
          (click)="closeMenu('inicio')"
          class="flex items-center gap-3 shrink-0 rounded-xl focus-visible:outline-diapason-amber"
          aria-label="Cello, cello y más cello - Ir al inicio"
        >
          <img
            [src]="site().logoFullWhite"
            alt="Cello, cello y más cello"
            class="h-12 sm:h-14 w-auto object-contain"
            width="180"
            height="56"
          />
        </a>

        <!-- Desktop navigation -->
        <ul class="hidden lg:flex items-center gap-1">
          @for (item of site().navItems; track item.id) {
            <li>
              <a
                [href]="'/' + item.href"
                (click)="onNavClick(item.id)"
                class="px-3.5 py-2 rounded-full text-sm font-semibold transition-colors"
                [class]="
                  activeSection() === item.id
                    ? 'bg-navy-soft text-ivory shadow-inner'
                    : 'text-ivory/85 hover:text-ivory hover:bg-navy-soft/60'
                "
              >
                {{ item.label }}
              </a>
            </li>
          }
        </ul>

        <div class="hidden lg:flex items-center gap-3">
          <a
            [href]="whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="clay-btn bg-diapason-amber text-navy px-5 py-2.5 text-sm"
          >
            <app-icon name="whatsapp" cssClass="w-4 h-4" />
            <span>Agendar por WhatsApp</span>
          </a>
        </div>

        <!-- Mobile menu button -->
        <button
          type="button"
          (click)="toggleMenu()"
          class="lg:hidden inline-flex items-center justify-center rounded-xl p-2.5 text-ivory hover:bg-navy-soft transition-colors cursor-pointer"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="mobile-nav-menu"
          aria-label="Abrir menú de navegación"
        >
          <app-icon [name]="menuOpen() ? 'close' : 'menu'" cssClass="w-6 h-6" />
        </button>
      </nav>

      <!-- Mobile drawer -->
      @if (menuOpen()) {
        <div
          id="mobile-nav-menu"
          class="lg:hidden border-t border-ivory/10 bg-navy-deep px-4 pt-3 pb-6 space-y-2"
        >
          @for (item of site().navItems; track item.id) {
            <a
              [href]="'/' + item.href"
              (click)="closeMenu(item.id)"
              class="block px-4 py-3 rounded-2xl text-base font-semibold transition-colors"
              [class]="
                activeSection() === item.id
                  ? 'bg-navy-soft text-ivory'
                  : 'text-ivory/90 hover:bg-navy-soft/60'
              "
            >
              {{ item.label }}
            </a>
          }
          <div class="pt-3">
            <a
              [href]="whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="clay-btn w-full bg-diapason-amber text-navy px-5 py-3.5 text-base"
            >
              <app-icon name="whatsapp" cssClass="w-5 h-5" />
              <span>Escribir por WhatsApp</span>
            </a>
          </div>
        </div>
      }
    </header>
  `,
})
export class NavbarComponent {
  private readonly content = inject(ContentService);
  private readonly scrollSpy = inject(ScrollSpyService);

  readonly site = this.content.site;
  readonly activeSection = this.scrollSpy.activeSection;
  readonly whatsappUrl = this.content.getWhatsappUrl();
  readonly menuOpen = signal(false);

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  onNavClick(sectionId: string): void {
    this.scrollSpy.setActive(sectionId);
  }

  closeMenu(sectionId: string): void {
    this.scrollSpy.setActive(sectionId);
    this.menuOpen.set(false);
  }
}
