// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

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
				"id":	'charManagementListGrid1',
            "alignment": 'center',
            "dataField": 'drawingNo',
            "caption":   lang["DRAWING_NO"]
        },
        {
				"id":	'charManagementListGrid2',
            "alignment": 'center',
            "dataField": 'drawingRev',
            "caption":   lang["DRAWING_REV"]

        },
        {
				"id":	'charManagementListGrid3',
            "alignment": 'center',
            "dataField": 'partNumber',
            "caption":   lang["PART_NUMBER"]

        },
        {
				"id":	'charManagementListGrid4',
            "alignment": 'center',
            "dataField": 'partRevision',
            "caption":   lang["PART_REVISION"]

        },
        {
				"id":	'charManagementListGrid5',
            "alignment": 'center',
            "dataField": 'supplier',
            "caption":   lang["SUPPLIER"]

        },
        {
				"id":	'charManagementListGrid6',
            "alignment": 'center',
            "dataField": 'siteCode',
            "caption":   lang["SITE_CODE"]
        },
        {
				"id":	'charManagementListGrid7',
            "alignment": 'center',
            "dataField": 'customerNumber',
            "caption":   lang["CUSTOMER"]
        },
        {
				"id":	'charManagementListGrid8',
            "alignment": 'center',
            "dataField": 'manufacturer',
            "caption":   lang["MANUFACTURER"]
        },
        {
				"id":	'charManagementListGrid9',
            "alignment": 'center',
            "dataField": 'poNumber',
            "caption":   lang["PO_NUMBER"]
        },
        {
				"id":	'charManagementListGrid10',
            "alignment": 'center',
            "dataField": 'poLine',
            "caption":   lang["PO_LINE"]
        },
        {
				"id":	'charManagementListGrid11',
            "alignment": 'center',
            "dataField": 'operationCode',
            "caption":   lang["OPERATION_CODE"]
        },
        {
				"id":	'charManagementListGrid12',
            "alignment": 'center',
            "dataField": 'stepOrder',
            "caption":   lang["STEP_ORDER"]

        },
        {
				"id":	'charManagementListGrid13',
            "alignment": 'center',
            "dataField": 'processCode',
            "caption":   lang["PROCESS_CODE"]
        },
        {
				"id":	'charManagementListGrid14',
            "alignment": 'center',
            "dataField": 'critStatus',
            "caption":   lang["CRITERIA_STATUS"]
        },
        {
				"id":	'charManagementListGrid15',
            "alignment": 'center',
            "dataField": 'critDesc',
            "caption":   lang["DESCRIPTION"]
        },
        {
				"id":	'charManagementListGrid16',
            "alignment": 'center',
            "dataField": 'uomType',
            "caption":   lang["UOM_TYPE"]
        },
        {
				"id":	'charManagementListGrid17',
            "alignment": 'center',
            "dataField": 'units2',
            "caption":   lang["UOM"]
        },
        {
				"id":	'charManagementListGrid18',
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

