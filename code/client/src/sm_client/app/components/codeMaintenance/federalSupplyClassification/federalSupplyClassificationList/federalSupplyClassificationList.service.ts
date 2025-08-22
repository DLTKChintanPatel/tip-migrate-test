// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class FederalSupplyClassificationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'federalSupplyClassificationListGrid1',
            "alignment": 'center',
            "dataField": 'fedSupplyClass',
            "caption":   lang["FEDERAL_SUPPLY_CLASSIFICATION"]
        },
        {
				"id":	'federalSupplyClassificationListGrid2',
            "alignment": 'center',
            "dataField": 'fedSupplyClassDesc',
            "caption":   lang["DESCRIPTION"]

        },
        {
				"id":	'federalSupplyClassificationListGrid3',
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang["REVISED_BY"]

        },
        {
				"id":	'federalSupplyClassificationListGrid4',
            "alignment": 'center',
            "dataType":  'date',
            "caption":   lang["DATE_REVISED"],
            "dataField": 'dateRevised',
            "format":    'MM/dd/yyyy HH:mm:ss',
        },
        {
				"id":	'federalSupplyClassificationListGrid5',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang["BUSINESS_UNIT"]

        }
        ]
        return columns;
    }
}

