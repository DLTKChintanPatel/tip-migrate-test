'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from './../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class PartGroupToCommonListService{
    constructor() {
    }

    getListGridColumns (lang: Map<string, string> ) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang["PART_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'partGroupDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }
}