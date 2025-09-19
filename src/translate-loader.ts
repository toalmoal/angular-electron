import { TranslateLoader as ApiTranslateLoader } from '@ngx-translate/core';

import { Observable, of } from 'rxjs';

import * as translationEn from 'assets/i18n/en.json';

const TRANSLATIONS: { [key: string]: { [key: string]: string } } = {
    en: translationEn
};

export class TranslateLoader implements ApiTranslateLoader {

    constructor() {
    }

    public getTranslation(lang: string): Observable<any> {
        return of(TRANSLATIONS[lang]);
    }

};

export function translateFactory() {
    return new TranslateLoader();
};