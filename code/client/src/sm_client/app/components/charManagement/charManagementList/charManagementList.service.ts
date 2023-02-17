// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';


@Injectable({
  providedIn: 'root',
})

export class CharManagementListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
            "alignment": 'center',
            "dataField": 'drawingNo',
            "caption":   lang["DRAWING_NO"]
        },
        {
            "alignment": 'center',
            "dataField": 'drawingRev',
            "caption":   lang["DRAWING_REV"]

        },
        {
            "alignment": 'center',
            "dataField": 'partNumber',
            "caption":   lang["PART_NUMBER"]

        },
        {
            "alignment": 'center',
            "dataField": 'partRevision',
            "caption":   lang["PART_REVISION"]

        },
        {
            "alignment": 'center',
            "dataField": 'supplier',
            "caption":   lang["SUPPLIER"]

        },
        {
            "alignment": 'center',
            "dataField": 'siteCode',
            "caption":   lang["SITE_CODE"]
        },
        {
            "alignment": 'center',
            "dataField": 'customerNumber',
            "caption":   lang["CUSTOMER"]
        },
        {
            "alignment": 'center',
            "dataField": 'manufacturer',
            "caption":   lang["MANUFACTURER"]
        },
        {
            "alignment": 'center',
            "dataField": 'poNumber',
            "caption":   lang["PO_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'poLine',
            "caption":   lang["PO_LINE"]
        },
        {
            "alignment": 'center',
            "dataField": 'operationCode',
            "caption":   lang["OPERATION_CODE"]
        },
        {
            "alignment": 'center',
            "dataField": 'stepOrder',
            "caption":   lang["STEP_ORDER"]

        },
        {
            "alignment": 'center',
            "dataField": 'processCode',
            "caption":   lang["PROCESS_CODE"]
        },
        {
            "alignment": 'center',
            "dataField": 'critStatus',
            "caption":   lang["CRITERIA_STATUS"]
        },
        {
            "alignment": 'center',
            "dataField": 'critDesc',
            "caption":   lang["DESCRIPTION"]
        },
        {
            "alignment": 'center',
            "dataField": 'uomType',
            "caption":   lang["UOM_TYPE"]
        },
        {
            "alignment": 'center',
            "dataField": 'units2',
            "caption":   lang["UOM"]
        },
        {
            "alignment":          'center',
            "dataField":          'isComplete',
            "caption":            lang["STATUS"],
            "calculateCellValue": function (data) {
                let cellvalue;
                if (data.isComplete === 'T') {
                    cellvalue = 'CMP';
                } else if (data.isComplete === 'F') {
                    cellvalue = 'WIP';
                } else {
                    cellvalue = 'NEW';
                }
                return cellvalue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'stepOrderSub',
            "caption":   lang["SUB_STEP_ORDER"]
        },
        ]
        return columns;
    }
}

