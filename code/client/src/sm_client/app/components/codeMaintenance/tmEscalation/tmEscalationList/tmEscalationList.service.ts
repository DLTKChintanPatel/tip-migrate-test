// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class TmEscalationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
          {
				"id":	'tmEscalationListGrid1',
            alignment: 'center',
            dataField: 'skillLevel',
            caption: lang['SKILL_LEVEL']
        },
        {
				"id":	'tmEscalationListGrid2',
            alignment: 'center',
            dataField: 'loginid',
            caption: lang['LOGIN_ID']
        },
        {
				"id":	'tmEscalationListGrid3',
            alignment: 'center',
            dataField: 'nextEscDate',
            dataType : 'date',
            caption: lang['DATE_NEXT_ESCALATION_DUE']
        },
        {
				"id":	'tmEscalationListGrid4',
            alignment: 'center',
            dataField: 'lastEscLoginid',
            caption: lang['LAST_ESCALATION_ID']
        }
        ]
        return columns;
    }
}

