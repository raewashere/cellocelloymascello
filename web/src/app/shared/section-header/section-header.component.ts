import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="align() === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'">
      @if (badge()) {
        <span
          class="clay-pill px-4 py-1.5 text-xs sm:text-sm font-bold tracking-wide uppercase mb-4"
          [class]="badgeClasses()"
        >
          {{ badge() }}
        </span>
      }
      <h2 class="text-h2 font-bold tracking-tight" [class]="titleClasses()">
        {{ title() }}
      </h2>
      @if (subtitle()) {
        <p class="mt-3 text-body-fluid" [class]="subtitleClasses()">
          {{ subtitle() }}
        </p>
      }
    </div>
  `,
})
export class SectionHeaderComponent {
  readonly badge = input<string>('');
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly align = input<'left' | 'center'>('center');
  readonly tone = input<'light' | 'dark' | 'diapason'>('light');

  badgeClasses(): string {
    switch (this.tone()) {
      case 'dark':
        return 'bg-navy-soft text-ivory border border-ivory/15';
      case 'diapason':
        return 'bg-diapason-amber text-diapason-green';
      default:
        return 'bg-sage-soft text-sage';
    }
  }

  titleClasses(): string {
    switch (this.tone()) {
      case 'dark':
      case 'diapason':
        return 'text-ivory';
      default:
        return 'text-navy';
    }
  }

  subtitleClasses(): string {
    switch (this.tone()) {
      case 'dark':
        return 'text-ivory/85';
      case 'diapason':
        return 'text-ivory/90';
      default:
        return 'text-sage';
    }
  }
}
