// LINT_TAG DB57B1A1542449EC6B82FC498DC66C05A7A7001568D110B4B2330FCF60CD9876
'use strict';
import { Injectable } from "@angular/core";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})

export class FactoryCodeListService {
    constructor () {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'factoryCodeListGrid1',
                alignment: 'center',
                dataField: 'factoryCode',
                caption:   lang['FACTORY_CODE']
            },
            {
				"id":	'factoryCodeListGrid2',
                alignment: 'center',
                dataField: 'factoryDesc',
                caption:   lang['DESCRIPTION']
            },
            {
				"id":	'factoryCodeListGrid3',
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
                dataField:          'appliesToDm',
                caption:            lang['APPLIES_TO_DM'],
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToDm == 'T' || data.appliesToDm == true) ? true : false;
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
                dataField:          'appliesToNc',
                caption:            lang['APPLIES_TO_NC'],
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                alignment:          'center',
                dataField:          'appliesToRi',
                caption:            lang['APPLIES_TO_RI'],
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToRi == 'T' || data.appliesToRi == true) ? true : false;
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
