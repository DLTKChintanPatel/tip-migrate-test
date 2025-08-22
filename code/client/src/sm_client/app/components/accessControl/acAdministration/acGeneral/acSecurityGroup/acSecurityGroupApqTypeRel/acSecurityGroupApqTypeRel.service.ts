// LINT_TAG 2AC442BCD777CA35841506A5CD627DCF9F114316F1E83C176E4FE0BCC7B58571
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
export class AcSecurityGroupApqTypeRelService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getSecGrpToApqTypeRelList(params) {
        return this.angularDataService.getSecGrpToApqTypeRelList(params).pipe(map(response => response.body ));
    }

    updateSecGrpToApqTypeRel(params) {
        return this.angularDataService.updateSecGrpToApqTypeRel(params).pipe(map(response => response.body ));
    }

    getActiveTypeList(params) {
        return this.angularDataService.getActiveTypeList(params).pipe(map(response => response.body ));
    }

    getListGridColumns(lang : Map<string, string>) {
        let columns:  Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'apqType',
                "caption":   lang["APQ_TYPE"]
            },
            {
                "alignment":    'center',
                "dataField":    'apqTypeDesc',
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
                "calculateCellValue": function(data) {
                    let cellvalue = (data.allowCreate == 'T' || data.allowCreate == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function(rowData, value, currentRowData) {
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
                "calculateCellValue": function(data) {
                    let cellvalue = (data.allowEdit == 'T' || data.allowEdit == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function(rowData, value, currentRowData) {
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
                "calculateCellValue": function(data) {
                    let cellvalue = (data.allowView == 'T' || data.allowView == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function(rowData, value, currentRowData) {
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
