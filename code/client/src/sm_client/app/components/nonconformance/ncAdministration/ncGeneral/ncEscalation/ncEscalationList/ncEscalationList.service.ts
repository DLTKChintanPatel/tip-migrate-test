'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class NcEscalationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang['NCNUMBER'],
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "caption":   lang['STATUS'],
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  'date',
                "caption":   lang['DATE_NEXT_ESC_DUE'],
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "caption":   lang['LAST_ESC_ID'],
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'ncProject',
                "caption":   lang['PROJECT'],
                "cssClass":  'readonly'
            },
        ]
        return columns;
    }
}

