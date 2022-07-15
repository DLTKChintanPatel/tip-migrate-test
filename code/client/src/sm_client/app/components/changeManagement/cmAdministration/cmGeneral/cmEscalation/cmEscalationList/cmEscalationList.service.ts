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
                "alignment": 'center',
                "dataField": 'cmnumber',
                "caption":   lang['CM_NUMBER'],
            },
            {
                "alignment": 'center',
                "dataField": 'cmStatus',
                "caption":   lang['STATUS'],
            },
            {
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  'date',
                "caption":   lang['DATE_NEXT_ESC_DUE'],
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
                "dataType":  'datetime',
                "caption":   lang['DATE_REVISED'],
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

