import { Location, NgTemplateOutlet } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { TranslocoService } from '@jsverse/transloco';

import { LanguageStore } from '@core/store/language.store';
import { DEFAULT_CV_LANG } from '@features/cv/cv.data';

import { CvPageComponent } from './cv.page';

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

@Component({ template: '' })
class StubPageComponent {}

const clickBack = async (harness: RouterTestingHarness): Promise<void> => {
  const button = harness.routeNativeElement?.querySelector<HTMLButtonElement>('.cv__back');

  expect(button?.textContent).toContain('Volver');
  button?.click();
  await harness.fixture.whenStable();
};

const configure = (): void => {
  TestBed.configureTestingModule({
    providers: [
      // The real LanguageStore drives the page; only Transloco's side effect is stubbed.
      { provide: TranslocoService, useValue: { setActiveLang: vi.fn() } },
      provideRouter([
        { component: StubPageComponent, path: '' },
        { component: StubPageComponent, path: 'about-me' },
        { component: CvPageComponent, path: 'cv' },
      ]),
    ],
  });
  // Nav and footer are not under test.
  TestBed.overrideComponent(CvPageComponent, {
    set: { imports: [NgTemplateOutlet], schemas: [CUSTOM_ELEMENTS_SCHEMA] },
  });
  TestBed.inject(LanguageStore).setLang(DEFAULT_CV_LANG);
};

const languageStore = (): LanguageStore => TestBed.inject(LanguageStore);

afterEach(() => localStorage.clear());

describe('CvPageComponent back button', () => {
  beforeEach(() => {
    configure();
  });

  it('goes back in history when the visitor came from another page of the site', async () => {
    const harness = await RouterTestingHarness.create('/about-me');
    await harness.navigateByUrl('/cv');
    const back = vi.spyOn(TestBed.inject(Location), 'back').mockImplementation(() => undefined);

    await clickBack(harness);

    expect(back).toHaveBeenCalledOnce();
    expect(TestBed.inject(Router).url).toBe('/cv');
  });

  it('goes to the home page when the CV was opened directly', async () => {
    const harness = await RouterTestingHarness.create('/cv');
    const back = vi.spyOn(TestBed.inject(Location), 'back');

    await clickBack(harness);

    expect(back).not.toHaveBeenCalled();
    expect(TestBed.inject(Router).url).toBe('/');
  });
});

describe('CvPageComponent language', () => {
  beforeEach(() => {
    configure();
  });

  const text = (harness: RouterTestingHarness, selector: string): string =>
    harness.routeNativeElement?.querySelector(selector)?.textContent?.trim() ?? '';

  it('renders the CV in the active language', async () => {
    languageStore().setLang('pt');
    const harness = await RouterTestingHarness.create('/cv');

    expect(text(harness, '.cv__back')).toContain('Voltar');
    expect(text(harness, '#cv-perfil')).toBe('Perfil');
    expect(text(harness, '#cv-experiencia')).toBe('Experiência');
    expect(TestBed.inject(Title).getTitle()).toContain('Currículo');
    expect(TestBed.inject(Meta).getTag('name="description"')?.content).toContain('Currículo');
  });

  it('switches language without reloading the page', async () => {
    const harness = await RouterTestingHarness.create('/cv');
    expect(text(harness, '#cv-experiencia')).toBe('Experiencia');

    languageStore().setLang('en');
    await harness.fixture.whenStable();

    expect(text(harness, '#cv-experiencia')).toBe('Experience');
    expect(text(harness, '.cv__when')).toContain('present');
    expect(TestBed.inject(Title).getTitle()).toContain('Resume');
  });

  it('labels the Spanish PDFs as Spanish on the English CV', async () => {
    languageStore().setLang('en');
    const harness = await RouterTestingHarness.create('/cv');
    const downloads = [...(harness.routeNativeElement?.querySelectorAll('.cv__download') ?? [])];

    expect(downloads.map((link) => link.getAttribute('href'))).toEqual([
      '/assets/cv/cv-francisco-javier-antunez.pdf',
      '/assets/cv/cv-francisco-javier-antunez-ats.pdf',
    ]);
    expect(downloads.every((link) => link.textContent?.includes('Spanish'))).toBe(true);
  });
});
