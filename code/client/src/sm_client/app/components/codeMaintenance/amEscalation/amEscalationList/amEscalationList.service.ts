// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class AmEscalationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'amEscalationListGrid1',
            alignment: 'center',
            dataField: 'auditStatus',
            caption: lang['STATUS']
        },
        {
				"id":	'amEscalationListGrid2',
            alignment: 'center',
            dataField: 'amsn',
            caption: lang['SEQUENCE_NUMBER']
        },
        {
				"id":	'amEscalationListGrid3',
            alignment: 'center',
            dataField: 'auditType',
            caption: lang['AUDIT_TYPE']
        },
        {
				"id":	'amEscalationListGrid4',
            alignment: 'center',
            dataField: 'nextEscDate',
            dataType: 'date',
            caption: lang['DATE_NEXT_ESCALATION_DUE']
        },
        {
				"id":	'amEscalationListGrid5',
            alignment: 'center',
            dataField: 'lastEscLoginid',
            caption: lang['LAST_ESCALATION_ID']
        }
        ]
        return columns;
    }
}

