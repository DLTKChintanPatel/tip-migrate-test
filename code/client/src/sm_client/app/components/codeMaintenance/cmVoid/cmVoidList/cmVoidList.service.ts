// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class CmVoidListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'cmVoidListGrid1',
            "alignment": 'center',
            "dataField": 'cmnumber',
            "caption":   lang["CM_NUMBER"]
        },
        {
				"id":	'cmVoidListGrid2',
            "alignment": 'center',
            "dataField": 'cmType',
            "caption":   lang["CM_TYPE"]
        },
        {
				"id":	'cmVoidListGrid3',
            "alignment": 'center',
            "dataField": 'cmStatus',
            "caption":   lang["CM_STATUS"]
        },
        {
				"id":	'cmVoidListGrid4',
            "alignment": 'center',
            "dataField": 'cmPn',
            "caption":   lang["PART_NUMBER"]
        },
        {
				"id":	'cmVoidListGrid5',
            "alignment": 'center',
            "dataField": 'cmPo',
            "caption":   lang["PO_NUMBER"]
        },
        {
				"id":	'cmVoidListGrid6',
            "alignment": 'center',
            "dataField": 'cmSummary',
            "caption":   lang["SUMMARY"]
        },
        {
				"id":	'cmVoidListGrid7',
            "alignment": 'center',
            "dataField": 'cmWhoResp',
            "caption":   lang["ASSIGNED_TO"]
        },
        {
				"id":	'cmVoidListGrid8',
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang["REVISED_BY"]
        },
        {
				"id":	'cmVoidListGrid9',
            "alignment": 'center',
            "dataField": 'dateModified',
            "caption":   lang["DATE_REVISED"],
            "dataType":  'date'
        },
        {
				"id":	'cmVoidListGrid10',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang["BUSINESS_UNIT"]
        }
        ]
        return columns;
    }
}

