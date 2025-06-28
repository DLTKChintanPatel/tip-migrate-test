'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class CmEscalationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'cmEscalationListGrid1',
                "alignment": 'center',
                "dataField": 'cmnumber',
                "caption":   lang['CM_NUMBER'],
            },
            {
				"id":	'cmEscalationListGrid2',
                "alignment": 'center',
                "dataField": 'cmStatus',
                "caption":   lang['STATUS'],
            },
            {
				"id":	'cmEscalationListGrid3',
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  'date',
                "caption":   lang['DATE_NEXT_ESC_DUE'],
            },
            {
				"id":	'cmEscalationListGrid4',
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "caption":   lang['LAST_ESC_ID'],
            },
            {
				"id":	'cmEscalationListGrid5',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY'],
            },
            {
				"id":	'cmEscalationListGrid6',
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'datetime',
                "caption":   lang['DATE_REVISED'],
            },
            {
				"id":	'cmEscalationListGrid7',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT'],
            },
        ]
        return columns;
    }
}

