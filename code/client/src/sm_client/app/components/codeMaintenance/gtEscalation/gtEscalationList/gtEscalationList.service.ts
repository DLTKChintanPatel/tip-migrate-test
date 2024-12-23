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
				"id":	'gtEscalationListGrid1',
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang['ASSET_NUMBER'],

            },
            {
				"id":	'gtEscalationListGrid2',
                "alignment": 'center',
                "dataField": 'escCalibDate',
                "caption":   lang['DATE_NEXT_CALIBRATION_ESCALATION_DUE'],
                "dataType":  'date'
            },
            {
				"id":	'gtEscalationListGrid3',
                "alignment": 'center',
                "dataField": 'escCalibLoginid',
                "caption":   lang['LAST_CALIBRATION_ESCALATION_ID'],
                "dataType":  'date'
            },
            {
				"id":	'gtEscalationListGrid4',
                "alignment": 'center',
                "dataField": 'escTransDate',
                "caption":   lang['DATE_NEXT_TRANSACTION_ESCALATION_DUE'],
                "dataType":  'date'
            },
            {
				"id":	'gtEscalationListGrid5',
                "alignment": 'center',
                "dataField": 'escTransLoginid',
                "caption":   lang['LAST_TRANSACTION_ESCALATION_ID'],
            },
            {
				"id":	'gtEscalationListGridPmType',
                "alignment":    'center',
                "dataField":    'pmType',
                "caption":      lang['PREVENTIVE_MAINTENANCE_TYPE'],
            },
            {
				"id":	'gtEscalationListGridEscPmDate',
                "alignment":    'center',
                "dataField":    'escPmDate',
                "caption":      lang['DATE_NEXT_PM_ESC_DUE'],
                "dataType":     'date'
            },
            {
				"id":	'gtEscalationListGridEscPmLoginid',
                "alignment":    'center',
                "dataField":    'escPmLoginid',
                "caption":      lang['LAST_PM_ESC_ID']
            },
            {
				"id":	'gtEscalationListGrid6',
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
            },
            {
				"id":	'gtEscalationListGrid7',
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false,
            },
            {
				"id":	'gtEscalationListGrid8',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT'],
            },
        ]
        return columns;
    }
}

