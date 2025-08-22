// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class FmeVoidListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'fmeVoidListGrid1',
            "alignment": 'center',
            "dataField": 'fmenumber',
            "caption":   lang["FME_NUMBER"]
        },
        {
				"id":	'fmeVoidListGrid2',
            "alignment": 'center',
            "dataField": 'fmeType',
            "caption":   lang["FME_TYPE"]
        },
        {
				"id":	'fmeVoidListGrid3',
            "alignment": 'center',
            "dataField": 'fmeStatus',
            "caption":   lang["FME_STATUS"]
        },
        {
				"id":	'fmeVoidListGrid4',
            "alignment": 'center',
            "dataField": 'fmePn',
            "caption":   lang["PART_NUMBER"]
        },
        {
				"id":	'fmeVoidListGrid5',
            "alignment": 'center',
            "dataField": 'fmePo',
            "caption":   lang["PO_NUMBER"]
        },
        {
				"id":	'fmeVoidListGrid6',
            "alignment": 'center',
            "dataField": 'fmeSummary',
            "caption":   lang["SUMMARY"]
        },
        {
				"id":	'fmeVoidListGrid7',
            "alignment": 'center',
            "dataField": 'fmeWhoResp',
            "caption":   lang["ASSIGNED_TO"]
        },
        {
				"id":	'fmeVoidListGrid8',
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang["REVISED_BY"]
        },
        {
				"id":	'fmeVoidListGrid9',
            "alignment": 'center',
            "dataField": 'dateModified',
            "caption":   lang["DATE_REVISED"],
            "dataType":  'date'
        },
        {
				"id":	'fmeVoidListGrid10',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang["BUSINESS_UNIT"]
        }
        ]
        return columns;
    }
}

