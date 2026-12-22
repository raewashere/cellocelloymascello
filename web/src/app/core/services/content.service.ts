import { Injectable, signal } from '@angular/core';
import { SITE_DATA, buildWhatsappUrl } from '../../data/site.data';
import { ABOUT_DATA } from '../../data/about.data';
import { MAGO_DIAPASON_DATA } from '../../data/mago-diapason.data';
import { GALLERY_PHOTOS, GALLERY_VIDEOS } from '../../data/gallery.data';
import { FAQ_DATA } from '../../data/faq.data';
import { LOCATIONS_DATA } from '../../data/locations.data';

@Injectable({ providedIn: 'root' })
export class ContentService {
  readonly site = signal(SITE_DATA).asReadonly();
  readonly about = signal(ABOUT_DATA).asReadonly();
  readonly magoDiapason = signal(MAGO_DIAPASON_DATA).asReadonly();
  readonly galleryPhotos = signal(GALLERY_PHOTOS).asReadonly();
  readonly galleryVideos = signal(GALLERY_VIDEOS).asReadonly();
  readonly faqs = signal(FAQ_DATA).asReadonly();
  readonly locations = signal(LOCATIONS_DATA).asReadonly();

  getWhatsappUrl(customMessage?: string): string {
    return buildWhatsappUrl(customMessage ?? this.site().defaultWhatsappText);
  }
}
