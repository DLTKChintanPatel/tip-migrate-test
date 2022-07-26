'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class GtEscalationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang['ASSET_NUMBER'],

            },
            {
                "alignment": 'center',
                "dataField": 'escCalibDate',
                "caption":   lang['DATE_NEXT_CALIBRATION_ESCALATION_DUE'],
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'escCalibLoginid',
                "caption":   lang['LAST_CALIBRATION_ESCALATION_ID'],
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'escTransDate',
                "caption":   lang['DATE_NEXT_TRANSACTION_ESCALATION_DUE'],
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'escTransLoginid',
                "caption":   lang['LAST_TRANSACTION_ESCALATION_ID'],
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false,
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

