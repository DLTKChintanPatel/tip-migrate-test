// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class RepairListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'repairListGrid1',
            "alignment": 'center',
            "dataField": 'repairCode',
            "caption":   lang["REPAIR_CODE"]
        },
        {
				"id":	'repairListGrid2',
            "alignment": 'center',
            "dataField": 'repairDesc',
            "caption":   lang["DESCRIPTION"]

        },
        {
				"id":	'repairListGrid3',
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang["REVISED_BY"]

        },
        {
				"id":	'repairListGrid4',
            "alignment": 'center',
            "dataType":  'date',
            "caption":   lang["DATE_REVISED"],
            "dataField": 'dateRevised',
            "format":    'MM/dd/yyyy HH:mm:ss',
        },
        {
				"id":	'repairListGrid5',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang["BUSINESS_UNIT"]

        }
        ]
        return columns;
    }
}

