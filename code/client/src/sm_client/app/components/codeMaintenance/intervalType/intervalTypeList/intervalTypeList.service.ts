// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class IntervalTypeListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'intervalTypeListGrid1',
            "alignment": 'center',
            "dataField": 'intervalType',
            "caption":   lang["INTERVAL_TYPE"]
        },
        {
				"id":	'intervalTypeListGrid2',
            "alignment": 'center',
            "dataField": 'intervalDesc',
            "caption":   lang["DESCRIPTION"]

        },

        {
            "alignment":          'center',
            "dataField":          'alwInterQtyCheckInUpdate',
            "caption":            lang["ALW_CUR_INTR_CHK_SCR"],
            "calculateCellValue": function (data) {
                let cellvalue = (data.alwInterQtyCheckInUpdate == 'T' || data.alwInterQtyCheckInUpdate == true) ? true : false;
                return cellvalue;
            },

        },
        {
            "alignment":          'center',
            "dataField":          'alwInterQtyPmUpdate',
            "caption":            lang["ALW_CUR_INTR_PM_SCR"],
            "calculateCellValue": function (data) {
                let cellvalue = (data.alwInterQtyPmUpdate == 'T' || data.alwInterQtyPmUpdate == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang["REVISED_BY"]

        },
        {
            "alignment": 'center',
            "dataType":  'date',
            "caption":   lang["DATE_REVISED"],
            "dataField": 'dateRevised',
            "format":    'MM/dd/yyyy HH:mm:ss',
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang["BUSINESS_UNIT"]

        }
        ]
        return columns;
    }
}

