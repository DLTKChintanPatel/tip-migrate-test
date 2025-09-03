'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root'
})

export class CountryCodeListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id": 'countryCodeListGrid1',
                alignment: 'center',
                dataField: 'countryCode',
                caption: lang["COUNTRY_CODE"]
            },
            {
				"id": 'countryCodeListGrid2',
                alignment: 'center',
                dataField: 'countryName',
                caption: lang["COUNTRY_NAME"]
            },
            {
				"id": 'countryCodeListGrid3',
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang["REVISED_BY"]
            },
            {
				"id": 'countryCodeListGrid4',
                alignment: 'center',
                dataField: 'dateModifiedValue',
                caption: lang["DATE_REVISED"],
                dataType !: 'date';
            }
        ]
        return columns;
    }
}

