// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class FmeEscalationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'fmeEscalationListGrid1',
            "alignment": 'center',
            "dataField": 'fmenumber',
            "caption":   lang['FME_NUMBER'],
        },
        {
				"id":	'fmeEscalationListGrid2',
            "alignment": 'center',
            "dataField": 'fmeStatus',
            "caption":   lang['STATUS'],
        },
        {
				"id":	'fmeEscalationListGrid3',
            "alignment": 'center',
            "dataField": 'nextEscDate',
            "dataType":  'date',
            "caption":   lang['DATE_NEXT_ESC_DUE'],
        },
        {
				"id":	'fmeEscalationListGrid4',
            "alignment": 'center',
            "dataField": 'lastEscLoginid',
            "caption":   lang['LAST_ESC_ID'],
        },
        {
				"id":	'fmeEscalationListGrid5',
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang['REVISED_BY'],
        },
        {
				"id":	'fmeEscalationListGrid6',
            "alignment": 'center',
            "dataField": 'dateModified',
            "dataType":  'date',
            "caption":   lang['DATE_REVISED'],
        },
        {
				"id":	'fmeEscalationListGrid7',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT'],
        },
        ]
        return columns;
    }
}

