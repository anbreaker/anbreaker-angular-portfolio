import { Location, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  ViewEncapsulation,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router } from '@angular/router';

import { LanguageStore } from '@core/store/language.store';
import { CV_DATA, DEFAULT_CV_LANG } from '@features/cv/cv.data';
import { FooterComponent } from '@features/footer/footer.component';
import { NavComponent } from '@features/nav/nav.component';

@Component({
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Print rules need @page and html-level selectors, so styles are global and scoped under .cv by hand.
  encapsulation: ViewEncapsulation.None,
  imports: [FooterComponent, NavComponent, NgTemplateOutlet],
  selector: 'app-cv-page',
  styleUrl: './cv.page.scss',
  templateUrl: './cv.page.html',
})
export class CvPageComponent {
  private readonly languageStore = inject(LanguageStore);
  private readonly location = inject(Location);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);
  private readonly title = inject(Title);

  private readonly openedFromAnotherPage = !!this.router.currentNavigation()?.previousNavigation;

  protected readonly cv = computed(
    () => CV_DATA[this.languageStore.currentLang()] ?? CV_DATA[DEFAULT_CV_LANG]
  );

  constructor() {
    effect(() => {
      const { metaDescription, pageTitle } = this.cv().labels;
      this.title.setTitle(pageTitle);
      this.meta.updateTag({ content: metaDescription, name: 'description' });
    });
  }

  protected goBack(): void {
    if (this.openedFromAnotherPage) {
      this.location.back();
      return;
    }

    void this.router.navigateByUrl('/');
  }
}
