// LINT_TAG 86FF537D8EA3360A40F274B32ABE02E55AA05C5659E3342BB9EC283468EFF5BF
'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class AcSecurityGroupCaTypeRelService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
    getListGridColumns ( lang : Map<string, string>, userData) {
        let columns:  Array<TipGridColumn> = [
            {
                "alignment":     'center',
                "dataField":     'caType',
                "caption":       lang["CA_TYPE"],
                //"validationRules": [{ type: "required" }],
                "customizeText": (e) => e.value ? e.value.toString().toUpperCase() : "",
            },
            {
                "alignment":    'center',
                "dataField":    'caTypeDesc',
                "caption":      lang["DESCRIPTION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'allowCreate',
                "caption":            lang["ALLOW_ABILITY_TO_CREATE"],
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowCreate == 'T' || data.allowCreate == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowEdit',
                "caption":            lang["ALLOW_ABILITY_TO_EDIT"],
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowEdit == 'T' || data.allowEdit == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowView',
                "caption":            lang["ALLOW_ABILITY_TO_VIEW"],
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowView == 'T' || data.allowView == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowClose',
                "caption":            lang["ALLOW_ABILITY_TO_CLOSE"],
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowClose == 'T' || data.allowClose == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang["REVISED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly'

            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang["DATE_REVISED"],
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType":     'date'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang["BUSINESS_UNIT"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang["ORIGINATING_BUSINESS_UNIT"],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

}
