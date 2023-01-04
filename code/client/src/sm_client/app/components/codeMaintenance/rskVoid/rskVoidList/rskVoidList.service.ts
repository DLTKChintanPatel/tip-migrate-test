// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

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
            "alignment": 'center',
            "dataField": 'rsknumber',
            "caption":   lang["RSK_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'rskType',
            "caption":   lang["RSK_TYPE"]
        },
        {
            "alignment": 'center',
            "dataField": 'rskStatus',
            "caption":   lang["RSK_STATUS"]
        },
        {
            "alignment": 'center',
            "dataField": 'rskPn',
            "caption":   lang["PART_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'rskPo',
            "caption":   lang["PO_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'rskSummary',
            "caption":   lang["SUMMARY"]
        },
        {
            "alignment": 'center',
            "dataField": 'rskWhoResp',
            "caption":   lang["ASSIGNED_TO"]
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang["REVISED_BY"]
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "caption":   lang["DATE_REVISED"],
            "dataType":  'date'
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang["BUSINESS_UNIT"],
        }
        ]
        return columns;
    }
}

