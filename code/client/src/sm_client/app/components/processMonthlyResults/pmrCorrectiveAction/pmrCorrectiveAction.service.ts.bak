'use strict';
import {Injectable} from "@angular/core";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class PmrCorrectiveActionService {
    constructor() {
    }

    getPmrCorrectiveActionGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'pmrCorrectiveActionGrid1',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'supplier',
                "caption":      lang['SUPPLIER']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'siteCode',
                "caption":      lang['SITE_CODE']
            },
            {
				"id":	'pmrCorrectiveActionGrid2',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'caNumber',
                "caption":      lang['CA_NUMBER']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'caSummary',
                "caption":      lang['SUMMARY']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'caStatus',
                "caption":      lang['CA_STATUS']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'partNumber',
                "caption":      lang['PART_NUMBER']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'poNumber',
                "caption":      lang['PO_NUMBER']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'lineNumber',
                "caption":      lang['PO_LINE_NUMBER']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'dateResponseReceived',
                "dataType":     'date',
                "caption":      lang['DATE_RESPONSE_RECEIVED']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'caExtension',
                "dataType":     'date',
                "caption":      lang['DATE_EXTENDED']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'caDateReq',
                "dataType":     'date',
                "caption":      lang['DATE_RESPONSE_DUE']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'caFlwDate',
                "dataType":     'date',
                "caption":      lang['DATE_VERIFIED']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'caFlwActionDue',
                "dataType":     'date',
                "caption":      lang['DATE_ACTION_DUE']
            },
            {
				"id":	'pmrCorrectiveActionGrid3',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'processDateCca',
                "dataType":     'date',
                "caption":      lang['DATE_PROCESSED_FROM_WCA_TO_WA']
            },
            {
				"id":	'pmrCorrectiveActionGrid4',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'processDateDis',
                "dataType":     'date',
                "caption":      lang['DATE_PROCESSED_FROM_NEW_TO_WCA']
            },
            {
				"id":	'pmrCorrectiveActionGrid5',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }

}