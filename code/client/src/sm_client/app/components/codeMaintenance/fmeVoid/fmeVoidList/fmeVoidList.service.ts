// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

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
            "alignment": 'center',
            "dataField": 'fmenumber',
            "caption":   lang["FME_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'fmeType',
            "caption":   lang["FME_TYPE"]
        },
        {
            "alignment": 'center',
            "dataField": 'fmeStatus',
            "caption":   lang["FME_STATUS"]
        },
        {
            "alignment": 'center',
            "dataField": 'fmePn',
            "caption":   lang["PART_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'fmePo',
            "caption":   lang["PO_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'fmeSummary',
            "caption":   lang["SUMMARY"]
        },
        {
            "alignment": 'center',
            "dataField": 'fmeWhoResp',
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
            "dataType":  'date'
        }
        ]
        return columns;
    }
}

