// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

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
            "alignment": 'center',
            "dataField": 'dmsn',
            "caption":   lang['DM_NUMBER'],
        },
        {
            "alignment": 'center',
            "dataField": 'dmStatus',
            "caption":   lang['STATUS'],
        },
        {
            "alignment": 'center',
            "dataField": 'nextEscDate',
            "caption":   lang['DATE_NEXT_ESC_DUE'],
            "dataType":  'date'
        },
        {
            "alignment": 'center',
            "dataField": 'lastEscLoginid',
            "caption":   lang['LAST_ESC_ID'],
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang['REVISED_BY'],
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "caption":   lang['DATE_REVISED'],
            "dataType":  'date'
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

