'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class CaEscalationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'canumber',
                "caption":   lang['CA_NUMBER'],
            },
            {
                "alignment": 'center',
                "dataField": 'caStatus',
                "caption":   lang['STATUS'],
            },
            {
                "alignment": 'center',
                "dataField": 'caFlwActionDue',
                "dataType":  'date',
                "caption":   lang['DATE_ACTION_DUE'],
            },
            {
                "alignment": 'center',
                "dataField": 'caDateReq',
                "dataType":  'date',
                "caption":   lang['DATE_RESPONSE_DUE'],
            },
            {
                "alignment": 'center',
                "dataField": 'caExtension',
                "dataType":  'date',
                "caption":   lang['DATE_EXTENDED'],
            },
            {
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  'date',
                "caption":   lang['DATE_NEXT_ESC_DUE'],
            },
            {
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "caption":   lang['LAST_ESC_ID'],
            },
            {
                "alignment": 'center',
                "dataField": 'caProject',
                "caption":   lang['PROJECT'],
            },
            {
                "alignment": 'center',
                "dataField": 'customerDueDate',
                "dataType":  'date',
                "caption":   lang['CUSTOMER_DUE_DATE'],
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT'],
            },
        ]
        return columns;
    }
}

