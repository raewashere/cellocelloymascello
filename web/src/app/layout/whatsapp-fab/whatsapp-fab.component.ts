import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content.service';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-whatsapp-fab',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      [href]="whatsappUrl"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enviar mensaje por WhatsApp a Cello, cello y más cello"
      class="fixed bottom-5 right-5 z-40 clay-btn bg-diapason-green text-ivory px-4 py-3.5 sm:px-5 shadow-xl border border-ivory/20"
    >
      <app-icon name="whatsapp" cssClass="w-6 h-6" />
      <span class="hidden sm:inline text-sm font-bold">WhatsApp</span>
    </a>
  `,
})
export class WhatsappFabComponent {
  private readonly content = inject(ContentService);
  readonly whatsappUrl = this.content.getWhatsappUrl();
}
