// LINT_TAG 421074C81303E9BA120F15FBE5C5D615FC2146D4B5342672FA57EC04E39C65CD
'use strict';
import { Injectable } from '@angular/core';
import $log from 'hlog';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class AcSecurityGroupSprTypeRelService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
    getListGridColumns ( lang : Map<string, string>, userData) {
        let columns: Array<TipGridColumn>  =  [
            {
				"id":	'acSecurityGroupSprTypeRelGrid1',
                "alignment":    'center',
                "dataField":    'sprType',
                "caption":      lang["SPR_TYPE"],
                //"validationRules": [{ type: "required" }],
                "customizeText": (e) => e.value ? e.value.toString().toUpperCase() : "",
            },
            {
				"id":	'acSecurityGroupSprTypeRelGrid2',
                "alignment":    'center',
                "dataField":    'sprTypeDesc' ? 'sprTypeDesc' : '',
                "caption":      lang["DESCRIPTION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'acSecurityGroupSprTypeRelGrid3',
                "alignment":    'center',
                "dataField":    'allowCreate',
                "caption":      lang["ALLOW_ABILITY_TO_CREATE"],
                "allowEditing": true,
                "dataType": 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.allowCreate == 'T' || data.allowCreate == true) ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'allowEdit',
                "caption":      lang["ALLOW_ABILITY_TO_EDIT"],
                "allowEditing": true,
                "dataType": 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.allowEdit == 'T' || data.allowEdit == true) ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'allowView',
                "caption":      lang["ALLOW_ABILITY_TO_VIEW"],
                "allowEditing": true,
                "dataType": 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.allowView == 'T' || data.allowView == true) ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'allowClose',
                "caption":      lang["ALLOW_ABILITY_TO_CLOSE"],
                "allowEditing": true,
                "dataType": 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.allowClose == 'T' || data.allowClose == true) ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified' ? 'whoModified' : '',
                "caption":      lang["REVISED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified' ? 'dateModified' : '',
                "caption":      lang["DATE_REVISED"],
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType" : 'date'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang["BUSINESS_UNIT"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

}
