// LINT_TAG 926496DF64A2B6E59DF2D2EAB29046E4D26E48F3A81C45272DD04B7DDA0D61FC
'use strict';
import { Injectable } from "@angular/core";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class ProcessCodeListService {
    constructor () { }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                alignment: 'center',
                dataField: 'processCode',
                caption:   lang['PROCESS_CODE']
            },
            {
                alignment: 'center',
                dataField: 'processDesc',
                caption:   lang['DESCRIPTION']
            },
            {
                alignment: 'center',
                dataField: 'processSpec',
                caption:   lang['PROCESS_SPEC']
            },
            {
                alignment: 'center',
                dataField: 'processSRev',
                caption:   lang['PROCESS_SREV']
            },
            {
                alignment: 'center',
                dataField: 'processCategory',
                caption:   lang['PROCESS_CATEGORY']
            },
            {
                alignment: 'center',
                dataField: 'processIntS',
                caption:   lang['PROCESS_INT_S']
            },
            {
                alignment: 'center',
                dataField: 'processIntSRev',
                caption:   lang['PROCESS_INT_S_REV']
            },
            {
                alignment: 'center',
                dataField: 'customerApproval',
                caption:   lang['CUSTOMER_APPROVAL_VERIFICATION']
            },
            {
                alignment: 'center',
                dataField: 'specialProcess',
                caption:   lang['SPECIAL_PROCESS_SUPPLIER_CODE']
            },
            {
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