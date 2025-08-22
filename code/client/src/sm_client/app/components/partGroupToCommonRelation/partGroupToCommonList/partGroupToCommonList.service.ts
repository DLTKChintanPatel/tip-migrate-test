'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from './src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class PartGroupToCommonListService{
    constructor() {
    }

    getListGridColumns (lang: Map<string, string> ) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'partGroupToCommonListGrid1',
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang["PART_GROUP"]
            },
            {
				"id":	'partGroupToCommonListGrid2',
                "alignment": 'center',
                "dataField": 'partGroupDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
				"id":	'partGroupToCommonListGrid3',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }
}