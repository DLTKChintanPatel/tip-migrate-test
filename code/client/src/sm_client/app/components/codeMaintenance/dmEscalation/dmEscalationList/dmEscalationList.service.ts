// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class DmEscalationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'dmEscalationListGrid1',
            "alignment": 'center',
            "dataField": 'dmsn',
            "caption":   lang['DM_NUMBER'],
        },
        {
				"id":	'dmEscalationListGrid2',
            "alignment": 'center',
            "dataField": 'dmStatus',
            "caption":   lang['STATUS'],
        },
        {
				"id":	'dmEscalationListGrid3',
            "alignment": 'center',
            "dataField": 'nextEscDate',
            "caption":   lang['DATE_NEXT_ESC_DUE'],
            "dataType":  'date'
        },
        {
				"id":	'dmEscalationListGrid4',
            "alignment": 'center',
            "dataField": 'lastEscLoginid',
            "caption":   lang['LAST_ESC_ID'],
        },
        {
				"id":	'dmEscalationListGrid5',
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang['REVISED_BY'],
        },
        {
				"id":	'dmEscalationListGrid6',
            "alignment": 'center',
            "dataField": 'dateModified',
            "caption":   lang['DATE_REVISED'],
            "dataType":  'date'
        },
        {
				"id":	'dmEscalationListGrid7',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT'],
        },
        ]
        return columns;
    }
}

