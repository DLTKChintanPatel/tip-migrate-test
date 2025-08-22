// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class AssetStatusListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'assetStatusListGrid1',
                "alignment": 'center',
                "dataField": 'gtStatusCode',
                "caption":   lang['TOOLCONSUMABLE_STATUS']
            },
            {
				"id":	'assetStatusListGrid2',
                "alignment": 'center',
                "dataField": 'statusDesc',
                "caption":   lang['DESCRIPTION']

            },
            {
				"id":	'assetStatusListGrid3',
                "alignment":          'center',
                "dataField":          'preventModUsage',
                "caption":            lang['USE_STANDARD_TOOL_ON_INSPECTION'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.preventModUsage == 'T' || data.preventModUsage == true) ? true : false;
                    return cellvalue;
                },

            },
            {
                "alignment":          'center',
                "dataField":          'preventTransChkOut',
                "caption":            lang['PREVENT_TRANSACTION_CHECKOUT'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.preventTransChkOut == 'T' || data.preventTransChkOut == true) ? true : false;
                    return cellvalue;
                },

            },
            {
                "alignment":          'center',
                "dataField":          'preventCalib',
                "caption":            lang['PREVENT_CALIBRATION'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.preventCalib == 'T' || data.preventCalib == true) ? true : false;
                    return cellvalue;
                },

            },
            {
                "alignment":          'center',
                "dataField":          'recalcCalDueChkOutEmp',
                "caption":            lang['OUT_BY_EMPLOYEE_TRANSACTIONS'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.recalcCalDueChkOutEmp == 'T' || data.recalcCalDueChkOutEmp == true) ? true : false;
                    return cellvalue;
                },

            },
            {
                "alignment":          'center',
                "dataField":          'recalcCalDueChkOutSup',
                "caption":            lang['OUT_TO_SUPPLIER_TRANSACTIONS'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.recalcCalDueChkOutSup == 'T' || data.recalcCalDueChkOutSup == true) ? true : false;
                    return cellvalue;
                },

            },
            {
                "alignment":          'center',
                "dataField":          'recalcCalDueTransOut',
                "caption":            lang['TRANSFER_OUT_TRANSACTION'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.recalcCalDueTransOut == 'T' || data.recalcCalDueTransOut == true) ? true : false;
                    return cellvalue;
                },

            },
            {
                "alignment":          'center',
                "dataField":          'preventToolsFromReport',
                "caption":            lang['FILTER_ASSET_WITH_THIS_STATUS'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.preventToolsFromReport == 'T' || data.preventToolsFromReport == true) ? true : false;
                    return cellvalue;
                },

            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang['REVISED_BY']

            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED'],
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']

            },

        ];
        return columns;
    }
}

