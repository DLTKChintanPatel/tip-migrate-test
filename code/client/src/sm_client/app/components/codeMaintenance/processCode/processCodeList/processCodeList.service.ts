// LINT_TAG 926496DF64A2B6E59DF2D2EAB29046E4D26E48F3A81C45272DD04B7DDA0D61FC
'use strict';
import { Injectable } from "@angular/core";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class ProcessCodeListService {
    constructor () { }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'processCodeListGrid1',
                alignment: 'center',
                dataField: 'processCode',
                caption:   lang['PROCESS_CODE']
            },
            {
				"id":	'processCodeListGrid2',
                alignment: 'center',
                dataField: 'processDesc',
                caption:   lang['DESCRIPTION']
            },
            {
				"id":	'processCodeListGrid3',
                alignment: 'center',
                dataField: 'processSpec',
                caption:   lang['PROCESS_SPEC']
            },
            {
				"id":	'processCodeListGrid4',
                alignment: 'center',
                dataField: 'processSRev',
                caption:   lang['PROCESS_SREV']
            },
            {
				"id":	'processCodeListGrid5',
                alignment: 'center',
                dataField: 'processCategory',
                caption:   lang['PROCESS_CATEGORY']
            },
            {
				"id":	'processCodeListGrid6',
                alignment: 'center',
                dataField: 'processIntS',
                caption:   lang['PROCESS_INT_S']
            },
            {
				"id":	'processCodeListGrid7',
                alignment: 'center',
                dataField: 'processIntSRev',
                caption:   lang['PROCESS_INT_S_REV']
            },
            {
				"id":	'processCodeListGrid8',
                alignment: 'center',
                dataField: 'customerApproval',
                caption:   lang['CUSTOMER_APPROVAL_VERIFICATION']
            },
            {
				"id":	'processCodeListGrid9',
                alignment: 'center',
                dataField: 'specialProcess',
                caption:   lang['SPECIAL_PROCESS_SUPPLIER_CODE']
            },
            {
				"id":	'processCodeListGrid10',
                alignment:          'center',
                dataField:          'appliesToAm',
                caption:            lang['APPLIES_TO_AM'],
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToAm == 'T' || data.appliesToAm == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                alignment:          'center',
                dataField:          'appliesToCa',
                caption:            lang['APPLIES_TO_CA'],
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToCa == 'T' || data.appliesToCa == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                alignment:          'center',
                dataField:          'appliesToIp',
                caption:            lang['APPLIES_TO_IP'],
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                alignment:          'center',
                dataField:          'appliesToNcCreate',
                caption:            lang['APPLIES_TO_NC_CREATE'],
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToNcCreate == 'T' || data.appliesToNcCreate == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                alignment:          'center',
                dataField:          'appliesToNcIdent',
                caption:            lang['APPLIES_TO_NC_IDENTIFICATION'],
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToNcIdent == 'T' || data.appliesToNcIdent == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                alignment:          'center',
                dataField:          'appliesToSr',
                caption:            lang['APPLIES_TO_SR'],
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToSr == 'T' || data.appliesToSr == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   lang['BUSINESS_UNIT']
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption:   lang['REVISED_BY']
            },
            {
                alignment: 'center',
                dataType:  'date',
                dataField: 'dateRevised',
                format:    'MM/dd/yyyy HH:mm:ss',
                caption:   lang['DATE_REVISED']
            }
        ];
        return columns;
    }
}