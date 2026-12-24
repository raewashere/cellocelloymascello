import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  afterNextRender,
  inject,
} from '@angular/core';
import { HeroSectionComponent } from '../../sections/hero/hero-section.component';
import { AboutSectionComponent } from '../../sections/about/about-section.component';
import { MagoDiapasonSectionComponent } from '../../sections/mago-diapason/mago-diapason-section.component';
import { GallerySectionComponent } from '../../sections/gallery/gallery-section.component';
import { FaqSectionComponent } from '../../sections/faq/faq-section.component';
import { LocationsSectionComponent } from '../../sections/locations/locations-section.component';
import { ContactSectionComponent } from '../../sections/contact/contact-section.component';
import { ScrollSpyService } from '../../core/services/scroll-spy.service';
import { SeoService } from '../../core/services/seo.service';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    HeroSectionComponent,
    AboutSectionComponent,
    MagoDiapasonSectionComponent,
    GallerySectionComponent,
    FaqSectionComponent,
    LocationsSectionComponent,
    ContactSectionComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero-section />
    <app-about-section />
    <app-mago-diapason-section />
    <app-gallery-section />
    <app-faq-section />
    <app-locations-section />
    <app-contact-section />
  `,
})
export class HomePageComponent implements OnDestroy {
  private readonly scrollSpy = inject(ScrollSpyService);
  private readonly seo = inject(SeoService);
  private readonly content = inject(ContentService);

  constructor() {
    this.seo.update(
      'Clases de Violonchelo y Mago Diapasón | Cello, cello y más cello',
      'Clases de violonchelo en CDMX (Narvarte) y Tlaxcala, y educación musical temprana (método Mago Diapasón) en Tlaxcala. Escuela dirigida por Lucila García García.',
      { canonicalPath: '/', robots: 'index, follow' }
    );

    afterNextRender(() => {
      const ids = this.content.site().navItems.map((item) => item.id);
      this.scrollSpy.observe(ids);
    });
  }

  ngOnDestroy(): void {
    this.scrollSpy.disconnect();
  }
}
