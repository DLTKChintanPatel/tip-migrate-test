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
				"id":	'caEscalationListGrid1',
                "alignment": 'center',
                "dataField": 'canumber',
                "caption":   lang['CA_NUMBER'],
            },
            {
				"id":	'caEscalationListGrid2',
                "alignment": 'center',
                "dataField": 'caStatus',
                "caption":   lang['STATUS'],
            },
            {
				"id":	'caEscalationListGrid3',
                "alignment": 'center',
                "dataField": 'caFlwActionDue',
                "dataType":  'date',
                "caption":   lang['DATE_ACTION_DUE'],
            },
            {
				"id":	'caEscalationListGrid4',
                "alignment": 'center',
                "dataField": 'caDateReq',
                "dataType":  'date',
                "caption":   lang['DATE_RESPONSE_DUE'],
            },
            {
				"id":	'caEscalationListGrid5',
                "alignment": 'center',
                "dataField": 'caExtension',
                "dataType":  'date',
                "caption":   lang['DATE_EXTENDED'],
            },
            {
				"id":	'caEscalationListGrid6',
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  'date',
                "caption":   lang['DATE_NEXT_ESC_DUE'],
            },
            {
				"id":	'caEscalationListGrid7',
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "caption":   lang['LAST_ESC_ID'],
            },
            {
				"id":	'caEscalationListGrid8',
                "alignment": 'center',
                "dataField": 'caProject',
                "caption":   lang['PROJECT'],
            },
            {
				"id":	'caEscalationListGrid9',
                "alignment": 'center',
                "dataField": 'customerDueDate',
                "dataType":  'date',
                "caption":   lang['CUSTOMER_DUE_DATE'],
            },
            {
				"id":	'caEscalationListGrid10',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT'],
            },
        ]
        return columns;
    }
}

