// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class ChEscalationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'chEscalationListGrid1',
            alignment: 'center',
            dataField: 'chnumber',
            caption: lang['CH_NUMBER']
        },
        {
				"id":	'chEscalationListGrid2',
            alignment: 'center',
            dataField: 'chStatus',
            caption: lang['STATUS']
        },
        {
				"id":	'chEscalationListGrid3',
            alignment: 'center',
            dataField: 'nextEscDate',
            caption: lang['DATE_NEXT_ESCALATION_DUE']
        },
        {
				"id":	'chEscalationListGrid4',
            alignment: 'center',
            dataField: 'lastEscLoginid',
            caption: lang['LAST_ESCALATION_ID']
        }
        ]
        return columns;
    }
}

