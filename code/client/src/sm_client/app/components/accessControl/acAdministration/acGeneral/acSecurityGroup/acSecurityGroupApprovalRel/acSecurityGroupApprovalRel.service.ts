// LINT_TAG EB2776B07F9336F12957AD514FF0D8D272F95A6047179B7F8161C766FE3B1D
'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class AcSecurityGroupApprovalRelService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns ( lang : Map<string, string>, userData) {
        let self = this;
        let columns:  Array<TipGridColumn> = [
            {
                "alignment":     'center',
                "dataField":     'approvalGroup',
                "caption":       lang["APPROVAL_GROUP"],
                //"validationRules": [{ type: "required" }],
                "customizeText": (e) => e.value ? e.value.toString().toUpperCase() : "",
                "cellTemplate": "approvalGroupViewTemplate",
                "editCellTemplate":"approvalGroupEditTemplate"
            },
            {
                "alignment":          'center',
                "dataField":          'approvalGroupDesc',
                "caption":            lang["DESCRIPTION"],
                "allowEditing":       false,
                "cssClass":           'readonly',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.approvalGroupDesc) ? data.approvalGroupDesc : null;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'whoModified',
                "caption":            lang["REVISED_BY"],
                "allowEditing":       false,
                "cssClass":           'readonly',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.whoModified) ? data.whoModified : null;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang["DATE_REVISED"],
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'date',
                "calculateCellValue": data => self.angularDataService.dateToFrmtDateDetailed(data.dateModified)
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
