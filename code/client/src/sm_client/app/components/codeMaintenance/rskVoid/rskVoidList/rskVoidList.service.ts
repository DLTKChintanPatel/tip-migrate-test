// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class RskVoidListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'rskVoidListGrid1',
            "alignment": 'center',
            "dataField": 'rsknumber',
            "caption":   lang["RSK_NUMBER"]
        },
        {
				"id":	'rskVoidListGrid2',
            "alignment": 'center',
            "dataField": 'rskType',
            "caption":   lang["RSK_TYPE"]
        },
        {
				"id":	'rskVoidListGrid3',
            "alignment": 'center',
            "dataField": 'rskStatus',
            "caption":   lang["RSK_STATUS"]
        },
        {
				"id":	'rskVoidListGrid4',
            "alignment": 'center',
            "dataField": 'rskPn',
            "caption":   lang["PART_NUMBER"]
        },
        {
				"id":	'rskVoidListGrid5',
            "alignment": 'center',
            "dataField": 'rskPo',
            "caption":   lang["PO_NUMBER"]
        },
        {
				"id":	'rskVoidListGrid6',
            "alignment": 'center',
            "dataField": 'rskSummary',
            "caption":   lang["SUMMARY"]
        },
        {
				"id":	'rskVoidListGrid7',
            "alignment": 'center',
            "dataField": 'rskWhoResp',
            "caption":   lang["ASSIGNED_TO"]
        },
        {
				"id":	'rskVoidListGrid8',
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang["REVISED_BY"]
        },
        {
				"id":	'rskVoidListGrid9',
            "alignment": 'center',
            "dataField": 'dateModified',
            "caption":   lang["DATE_REVISED"],
            "dataType":  'date'
        },
        {
				"id":	'rskVoidListGrid10',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang["BUSINESS_UNIT"],
        }
        ]
        return columns;
    }
}

