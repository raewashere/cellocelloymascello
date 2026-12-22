import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { VideoItem } from '../../core/models/content.models';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-youtube-facade',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="clay-card clay-card-hover overflow-hidden flex flex-col h-full">
      <div class="relative aspect-video w-full bg-navy overflow-hidden">
        @if (isPlaying() && !video().isPlaceholder) {
          <iframe
            class="w-full h-full border-0"
            [src]="embedUrl()"
            [title]="video().title"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
            loading="lazy"
          ></iframe>
        } @else {
          @if (video().isPlaceholder) {
            <div class="w-full h-full bg-gradient-to-br from-navy via-navy-soft to-navy-deep flex flex-col items-center justify-center p-5 text-center text-ivory">
              <div class="w-14 h-14 rounded-full bg-diapason-amber text-navy flex items-center justify-center shadow-lg mb-3">
                <app-icon name="play" cssClass="w-7 h-7 translate-x-0.5" />
              </div>
              <span class="text-xs font-semibold uppercase tracking-wider text-diapason-amber">
                Video YouTube listo para enlazar
              </span>
              <p class="mt-1 text-xs text-ivory/80 max-w-xs">
                Agrega el ID de YouTube en <code class="text-ivory font-semibold">gallery.data.ts</code>
              </p>
            </div>
          } @else {
            <button
              type="button"
              (click)="play()"
              class="group relative w-full h-full cursor-pointer text-left"
              [attr.aria-label]="'Reproducir video: ' + video().title"
            >
              <img
                [src]="thumbnailUrl()"
                [alt]="video().title"
                loading="lazy"
                class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div class="absolute inset-0 bg-navy-deep/35 group-hover:bg-navy-deep/20 transition-colors flex items-center justify-center">
                <span class="clay-btn bg-diapason-amber text-navy w-16 h-16 p-0">
                  <app-icon name="play" cssClass="w-8 h-8 translate-x-0.5" />
                </span>
              </div>
            </button>
          }
        }
      </div>

      <div class="p-5 flex-1 flex flex-col">
        <h4 class="font-display font-semibold text-lg text-navy leading-snug">
          {{ video().title }}
        </h4>
        <p class="mt-1.5 text-sm text-sage leading-relaxed">
          {{ video().description }}
        </p>
      </div>
    </article>
  `,
})
export class YoutubeFacadeComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly video = input.required<VideoItem>();
  readonly isPlaying = signal(false);

  readonly thumbnailUrl = computed(
    () => `https://i.ytimg.com/vi/${this.video().youtubeId}/hqdefault.jpg`
  );

  readonly embedUrl = computed<SafeResourceUrl>(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube-nocookie.com/embed/${this.video().youtubeId}?autoplay=1&rel=0`
    )
  );

  play(): void {
    if (!this.video().isPlaceholder) {
      this.isPlaying.set(true);
    }
  }
}
