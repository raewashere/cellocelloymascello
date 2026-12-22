import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './layout/navbar/navbar.component';
import { FooterComponent } from './layout/footer/footer.component';
import { WhatsappFabComponent } from './layout/whatsapp-fab/whatsapp-fab.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, WhatsappFabComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      href="#contenido-principal"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 clay-btn bg-diapason-amber text-navy px-4 py-2 text-sm"
    >
      Saltar al contenido principal
    </a>

    <div class="min-h-screen flex flex-col bg-ivory text-navy">
      <app-navbar />
      <main id="contenido-principal" class="flex-1">
        <router-outlet />
      </main>
      <app-footer />
      <app-whatsapp-fab />
    </div>
  `,
})
export class AppComponent {}
