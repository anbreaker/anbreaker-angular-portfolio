import { CvData, SupportedLang } from '@core/interfaces/portfolio.interfaces';

import { CV_DATA_EN } from './cv.data.en';
import { CV_DATA_ES } from './cv.data.es';
import { CV_DATA_PT } from './cv.data.pt';

/** Language of cv.md and of any language without its own CV. */
export const DEFAULT_CV_LANG: SupportedLang = 'es';

export const CV_DATA: Record<SupportedLang, CvData> = {
  en: CV_DATA_EN,
  es: CV_DATA_ES,
  pt: CV_DATA_PT,
};
