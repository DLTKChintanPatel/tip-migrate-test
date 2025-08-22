// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class CostWorkTypeListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'costWorkTypeListGrid1',
            "alignment": 'center',
            "dataField": 'costWorkType',
            "caption":   lang["COST_WORK_TYPE"]
        },
        {
				"id":	'costWorkTypeListGrid2',
            "alignment": 'center',
            "dataField": 'costWorkTypeDesc',
            "caption":   lang["DESCRIPTION"]
        },
        {
				"id":	'costWorkTypeListGrid3',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang["BUSINESS_UNIT"]
        },
        {
				"id":	'costWorkTypeListGrid4',
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang["REVISED_BY"]
        },
        {
				"id":	'costWorkTypeListGrid5',
            "alignment": 'center',
            "dataType":  'date',
            "dataField": 'dateRevised',
            "format":    'MM/dd/yyyy HH:mm:ss',
            "caption":   lang["DATE_REVISED"]
        }
        ]
        return columns;
    }
}

