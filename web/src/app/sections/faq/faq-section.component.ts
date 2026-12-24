import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ContentService } from '../../core/services/content.service';
import { SectionHeaderComponent } from '../../shared/section-header/section-header.component';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-faq-section',
  standalone: true,
  imports: [SectionHeaderComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="faq" class="bg-mist py-20 sm:py-24">
      <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <app-section-header
          badge="Preguntas Frecuentes"
          title="Resolvemos tus dudas"
          subtitle="Todo lo que necesitas saber para iniciar tus clases de violonchelo o Mago Diapasón"
        />

        <div class="mt-12 space-y-4">
          @for (item of faqs(); track item.id; let idx = $index) {
            <div class="clay-card overflow-hidden">
              <h3>
                <button
                  type="button"
                  (click)="toggle(item.id)"
                  [attr.aria-expanded]="openId() === item.id"
                  [attr.aria-controls]="'faq-panel-' + item.id"
                  [id]="'faq-btn-' + item.id"
                  class="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-mist/50 transition-colors"
                >
                  <span class="font-display text-base sm:text-lg font-semibold text-navy">
                    {{ idx + 1 }}. {{ item.question }}
                  </span>
                  <span
                    class="w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200"
                    [class]="
                      openId() === item.id
                        ? 'bg-navy text-ivory rotate-180'
                        : 'bg-sage-soft text-sage'
                    "
                  >
                    <app-icon name="chevron-down" cssClass="w-5 h-5" />
                  </span>
                </button>
              </h3>

              @if (openId() === item.id) {
                <div
                  [id]="'faq-panel-' + item.id"
                  role="region"
                  [attr.aria-labelledby]="'faq-btn-' + item.id"
                  class="px-6 pb-6 pt-1 text-sm sm:text-base text-navy/85 leading-relaxed text-justify hyphens-auto border-t border-navy/5"
                >
                  {{ item.answer }}
                </div>
              }
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class FaqSectionComponent {
  private readonly content = inject(ContentService);

  readonly faqs = this.content.faqs;
  readonly openId = signal<string | null>('faq-1');

  toggle(id: string): void {
    this.openId.update((current) => (current === id ? null : id));
  }
}
