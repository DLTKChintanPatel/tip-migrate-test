// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class SupplierStatusListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'supplierStatusListGrid1',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'statusCode',
                "caption":      lang['MRP_STATUS']
            },
            {
				"id":	'supplierStatusListGrid2',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'supplierStatus',
                "caption":      lang['STATUS']
            },
            {
				"id":	'supplierStatusListGrid3',
                "allowEditing": false,
                "alignment": 'center',
                "dataField": 'statusDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'supplierStatusListGrid4',
                "alignment":          'center',
                "dataField":          'appliesToSupplier',
                "caption":            lang['APPLIES_TO_SUPPLIER'],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToSupplier == 'T' || data.appliesToSupplier == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToPart',
                "caption":            lang['APPLIES_TO_PART'],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToPart == 'T' || data.appliesToPart == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCommodity',
                "caption":            lang['APPLIES_TO_COMMODITY'],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToCommodity == 'T' || data.appliesToCommodity == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang['REVISED_BY'],
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'dateRevised',
                "dataType":     'date',
                "caption":      lang['DATE_REVISED']
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT']
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'pnAslStatus',
                "caption":      lang['PN_ASL_STATUS']
            }
        ];
        return columns;
    }
}

