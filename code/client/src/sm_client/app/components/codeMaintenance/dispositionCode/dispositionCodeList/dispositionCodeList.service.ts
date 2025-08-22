'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class DispositionCodeListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'dispositionCodeListGrid1',
                "alignment": 'center',
                "dataField": 'disCode',
                "caption":   lang['DISPOSITION_CODE'],
            },
            {
				"id":	'dispositionCodeListGrid2',
                "alignment": 'center',
                "dataField": 'disLongDesc',
                "caption":   lang['DESCRIPTION'],
            },
            {
				"id":	'dispositionCodeListGrid3',
                "alignment": 'center',
                "dataField": 'mrpDisCode',
                "caption":   lang['MRP_DISPOSITION_CODE'],
            },
            {
				"id":	'dispositionCodeListGrid4',
                "alignment":          'center',
                "dataField":          'forceFailChain',
                "caption":            lang['FORCE_FAILURE_CHAIN'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.forceFailChain == 'T' || data.forceFailChain == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'forcePopupComplete',
                "caption":            lang['FORCE_POPUP_COMPLETE'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.forcePopupComplete == 'T' || data.forcePopupComplete == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'promptForConfigUpdate',
                "caption":            lang['PROMPT_USER_FOR_TRACEABLE_CONFIGURATION_UPDATE'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.promptForConfigUpdate == 'T' || data.promptForConfigUpdate == true) ? true : false;
                    return cellvalue;
                },
                "dataType": 'date'
            },
            {
                "alignment":          'center',
                "dataField":          'deviceHistoryCheck',
                "caption":            lang['DEVICE_HISTORY_EXCEPTION_CHECKING'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.deviceHistoryCheck == 'T' || data.deviceHistoryCheck == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'useForRework',
                "caption":            lang['USED_FOR_QUALIFYING_EXCESSIVE_REWORK'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useForRework == 'T' || data.useForRework == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'markNoNaAppr',
                "caption":            lang['DO_NOT_ALLOW_NC_APPROVAL_TO_BE_MARKED_NA'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.markNoNaAppr == 'T' || data.markNoNaAppr == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT'],
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang['DATE_REVISED']
            },
        ]
        return columns;
    }
}

