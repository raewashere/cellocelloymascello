import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ContentService } from '../../core/services/content.service';
import { AboutBlock, TeacherPhoto } from '../../core/models/content.models';
import { SectionHeaderComponent } from '../../shared/section-header/section-header.component';
import { IconComponent } from '../../shared/icon/icon.component';

interface AboutStoryRow {
  block: AboutBlock;
  photo?: TeacherPhoto;
  index: number;
}

@Component({
  selector: 'app-about-section',
  standalone: true,
  imports: [SectionHeaderComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="quien-soy" class="bg-ivory py-20 sm:py-24 overflow-hidden">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <app-section-header
          badge="Tu maestra"
          [title]="about().sectionTitle"
          [subtitle]="about().sectionSubtitle"
        />

        <!-- Teacher Intro Banner -->
        <div class="mt-12 clay-card-mist p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex items-center gap-4">
            <div class="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-diapason-amber shadow-md">
              <app-icon name="music" cssClass="w-6 h-6" />
            </div>
            <div>
              <h3 class="font-display text-2xl font-bold text-navy">{{ about().teacherName }}</h3>
              <p class="mt-0.5 text-sm sm:text-base font-medium text-sage">{{ about().teacherRole }}</p>
            </div>
          </div>
          <a
            [href]="whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="clay-btn bg-navy text-ivory px-6 py-3 text-sm shrink-0"
          >
            <app-icon name="whatsapp" cssClass="w-4 h-4 text-diapason-amber" />
            <span>Platicar con Lucila</span>
          </a>
        </div>

        <!-- Alternating Photo + Text Story Rows -->
        <div class="mt-14 space-y-12 lg:space-y-16">
          @for (row of storyRows(); track row.block.id) {
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <!-- Photo Column (alternates left/right on desktop) -->
              @if (row.photo; as photo) {
                <div
                  class="lg:col-span-5 relative group"
                  [class]="row.index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'"
                >
                  <!-- Soft decorative backdrop -->
                  <div
                    aria-hidden="true"
                    class="pointer-events-none absolute -inset-3 rounded-[2rem] opacity-70 blur-xl transition-opacity duration-300 group-hover:opacity-100"
                    [class]="
                      row.index % 2 === 1
                        ? 'bg-gradient-to-tr from-diapason-amber/20 via-sage-soft to-transparent'
                        : 'bg-gradient-to-br from-navy/15 via-sage-soft to-transparent'
                    "
                  ></div>

                  <figure class="relative clay-card overflow-hidden">
                    <div class="overflow-hidden">
                      <img
                        [src]="photo.src"
                        [alt]="photo.alt"
                        loading="lazy"
                        class="w-full aspect-[4/5] max-h-[470px] object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <figcaption class="px-5 py-3.5 bg-ivory flex items-center justify-between gap-3 border-t border-navy/5">
                      <span class="text-xs sm:text-sm font-semibold text-sage">
                        {{ photo.caption }}
                      </span>
                      <span class="clay-pill bg-sage-soft text-sage px-2.5 py-0.5 text-[11px] font-bold">
                        0{{ row.index + 1 }}
                      </span>
                    </figcaption>
                  </figure>
                </div>
              }

              <!-- Text Column -->
              <article
                class="lg:col-span-7 clay-card clay-card-hover p-7 sm:p-9"
                [class]="row.index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'"
              >
                <span class="clay-pill bg-sage-soft text-sage px-3.5 py-1 text-xs font-bold uppercase tracking-wider mb-4">
                  {{ row.block.eyebrow }}
                </span>

                <h3 class="text-h3 font-bold text-navy">{{ row.block.title }}</h3>

                <div class="mt-4 space-y-4 text-body-fluid text-navy/85 text-justify hyphens-auto">
                  @for (paragraph of row.block.paragraphs; track paragraph) {
                    <p>{{ paragraph }}</p>
                  }
                </div>

                @if (row.block.bullets?.length) {
                  <ul class="mt-6 space-y-3">
                    @for (item of row.block.bullets; track item) {
                      <li class="flex items-start gap-3 rounded-2xl bg-mist/85 border border-sage/15 px-4 py-3 text-sm sm:text-base text-navy/90 text-justify hyphens-auto">
                        <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-soft text-sage">
                          <app-icon name="check" cssClass="w-3.5 h-3.5" />
                        </span>
                        <span>{{ item }}</span>
                      </li>
                    }
                  </ul>
                }
              </article>
            </div>
          }
        </div>

        <!-- Featured Philosophy Quote Banner (with 4th portrait on right) -->
        <blockquote
          class="mt-16 clay-card-dark bg-gradient-to-br from-navy via-navy-deep to-navy text-ivory p-8 sm:p-10 lg:p-12 relative overflow-hidden border-2 border-diapason-amber/35"
        >
          <span
            aria-hidden="true"
            class="pointer-events-none select-none absolute -top-6 left-6 font-display text-[9rem] sm:text-[11rem] leading-none text-diapason-amber/10"
          >
            “
          </span>

          <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div
              class="text-center lg:text-left"
              [class]="quotePhoto() ? 'lg:col-span-8' : 'lg:col-span-12 max-w-4xl mx-auto text-center'"
            >
              <div class="inline-flex items-center gap-2 clay-pill bg-navy-soft/80 border border-diapason-amber/35 px-4 py-1.5 text-diapason-amber mb-5">
                <app-icon name="heart" cssClass="w-4 h-4" />
                <span class="text-xs font-bold uppercase tracking-wider">Filosofía de enseñanza</span>
              </div>

              <p class="font-display text-xl sm:text-2xl lg:text-[1.85rem] font-semibold leading-snug text-ivory">
                “{{ about().quote }}”
              </p>

              <footer class="mt-6 flex flex-col sm:flex-row items-center lg:items-center justify-center lg:justify-between gap-4">
                <div class="flex items-center gap-3 text-sm sm:text-base font-semibold text-diapason-amber">
                  <span class="h-px w-8 bg-diapason-amber/50" aria-hidden="true"></span>
                  <span>{{ about().quoteAuthor }}</span>
                </div>

                <a
                  [href]="whatsappUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="clay-btn bg-diapason-amber text-navy px-6 py-3 text-sm"
                >
                  <app-icon name="whatsapp" cssClass="w-4 h-4" />
                  <span>Agenda tu primera clase</span>
                </a>
              </footer>
            </div>

            @if (quotePhoto(); as portrait) {
              <div class="lg:col-span-4 flex justify-center lg:justify-end">
                <figure class="w-full max-w-[260px] rounded-3xl overflow-hidden border-2 border-diapason-amber/40 shadow-2xl bg-navy-soft/40">
                  <img
                    [src]="portrait.src"
                    [alt]="portrait.alt"
                    loading="lazy"
                    class="w-full aspect-[4/5] object-cover object-top"
                  />
                  <figcaption class="px-4 py-2.5 text-center text-xs font-semibold text-ivory/90 bg-navy-deep/80">
                    {{ portrait.caption }}
                  </figcaption>
                </figure>
              </div>
            }
          </div>
        </blockquote>
      </div>
    </section>
  `,
})
export class AboutSectionComponent {
  private readonly content = inject(ContentService);

  readonly about = this.content.about;
  readonly whatsappUrl = this.content.getWhatsappUrl(
    '¡Hola Lucila! Vi tu semblanza en la página y me gustaría pedir informes sobre tus clases.'
  );

  readonly storyRows = computed<AboutStoryRow[]>(() => {
    const data = this.about();
    const photoMap = new Map(data.photos.map((photo) => [photo.id, photo]));

    return data.blocks.map((block, index) => ({
      block,
      photo: block.photoId ? photoMap.get(block.photoId) : data.photos[index],
      index,
    }));
  });

  readonly quotePhoto = computed<TeacherPhoto | undefined>(() => {
    const data = this.about();
    if (!data.quotePhotoId) {
      return undefined;
    }
    return data.photos.find((photo) => photo.id === data.quotePhotoId);
  });
}
