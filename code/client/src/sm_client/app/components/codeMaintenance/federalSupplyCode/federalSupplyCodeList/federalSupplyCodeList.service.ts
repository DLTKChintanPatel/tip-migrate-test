'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class FederalSupplyCodeListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'federalSupplyCodeListGrid1',
                "alignment": 'center',
                "dataField": 'fedSupplyCode',
                "caption":   lang['FEDERAL_SUPPLY_CODE']
            },
            {
				"id":	'federalSupplyCodeListGrid2',
                "alignment": 'center',
                "dataField": 'fedSupplyCodeDesc',
                "caption":   lang['DESCRIPTION']

            },
            {
				"id":	'federalSupplyCodeListGrid3',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang['REVISED_BY']

            },
            {
				"id":	'federalSupplyCodeListGrid4',
                "alignment": 'center',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED'],
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss'
            },
            {
				"id":	'federalSupplyCodeListGrid5',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ]
        return columns;
    }
}

