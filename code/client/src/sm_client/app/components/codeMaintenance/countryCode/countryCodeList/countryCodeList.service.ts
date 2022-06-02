// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class CountryCodeListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                alignment: 'center',
                dataField: 'countryCode',
                caption: lang["COUNTRY_CODE"]
            },
            {
                alignment: 'center',
                dataField: 'countryName',
                caption: lang["COUNTRY_NAME"]
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang["REVISED_BY"]
            },
            {
                alignment: 'center',
                dataField: 'dateModifiedValue',
                caption: lang["DATE_REVISED"],
                dataType : 'date'
            }
        ]
        return columns;
    }
}

