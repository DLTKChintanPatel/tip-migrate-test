// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class ApqEscalationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'apqEscalationListGrid1',
            "alignment": 'center',
            "dataField": 'apqnumber',
            "caption":   lang['APQ_NUMBER'],
        },
        {
				"id":	'apqEscalationListGrid2',
            "alignment": 'center',
            "dataField": 'apqStatus',
            "caption":   lang['STATUS'],
        },
        {
				"id":	'apqEscalationListGrid3',
            "alignment": 'center',
            "dataField": 'nextEscDate',
            "dataType":  'date',
            "caption":   lang['DATE_NEXT_ESC_DUE'],
        },
        {
				"id":	'apqEscalationListGrid4',
            "alignment": 'center',
            "dataField": 'lastEscLoginid',
            "caption":   lang['LAST_ESC_ID'],
        },
        {
				"id":	'apqEscalationListGrid5',
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang['REVISED_BY'],
        },
        {
				"id":	'apqEscalationListGrid6',
            "alignment": 'center',
            "dataField": 'dateModified',
            "dataType":  'date',
            "caption":   lang['DATE_REVISED'],
        },
        {
				"id":	'apqEscalationListGrid7',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT'],
        },
        ]
        return columns;
    }
}

