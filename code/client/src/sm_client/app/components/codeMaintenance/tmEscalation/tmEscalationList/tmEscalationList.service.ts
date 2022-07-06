// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class TmEscalationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
          {
            alignment: 'center',
            dataField: 'skillLevel',
            caption: lang['SKILL_LEVEL']
        },
        {
            alignment: 'center',
            dataField: 'loginid',
            caption: lang['LOGIN_ID']
        },
        {
            alignment: 'center',
            dataField: 'nextEscDate',
            dataType : 'date',
            caption: lang['DATE_NEXT_ESCALATION_DUE']
        },
        {
            alignment: 'center',
            dataField: 'lastEscLoginid',
            caption: lang['LAST_ESCALATION_ID']
        }
        ]
        return columns;
    }
}

