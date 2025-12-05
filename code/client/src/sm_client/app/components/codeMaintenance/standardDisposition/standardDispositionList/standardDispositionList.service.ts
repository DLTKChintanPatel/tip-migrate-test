'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class StandardDispositionListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'standardDispositionListGrid1',
                "alignment": 'center',
                "dataField": 'shortDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'standardDispositionListGrid2',
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang['REVISED_BY']
            },
            {
				"id":	'standardDispositionListGrid3',
                "alignment": 'center',
                "dataField": 'ndate',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED']
            },
            {
				"id":	'standardDispositionListGrid4',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ]
        return columns;
    }
}

