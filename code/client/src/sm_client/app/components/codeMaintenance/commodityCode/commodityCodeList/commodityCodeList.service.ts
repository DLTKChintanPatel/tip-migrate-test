// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class CommodityCodeListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'commodityCodeListGrid1',
            "alignment": 'center',
            "dataField": 'commRefNum',
            "caption":   lang['COMMODITY_CODE']
        },
        {
				"id":	'commodityCodeListGrid2',
            "alignment": 'center',
            "dataField": 'commDesc',
            "caption":   lang['DESCRIPTION']
        },
        {
				"id":	'commodityCodeListGrid3',
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang['REVISED_BY']
        },
        {
				"id":	'commodityCodeListGrid4',
            "alignment": 'center',
            "dataType":  'date',
            "dataField": 'dateRevised',
            "format":    'MM/dd/yyyy HH:mm:ss',
            "caption":   lang['DATE_REVISED']
        },
        {
				"id":	'commodityCodeListGrid5',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
        }
        ]
        return columns;
    }
}

