// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class ProgramToNcrApprovalRelationResultService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
        {
            "alignment":    'center',
            "dataField":    'loginid',
            "caption":      lang["LOGIN_ID"]
        },
        {
            "alignment":    'center',
            "dataField":    'firstname' ? 'firstname' : null,
            "caption":      lang["FIRST_NAME"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'lastname' ? 'lastname' : null,
            "caption":      lang["LAST_NAME"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'whoModified' ? 'whoModified' : null,
            "caption":      lang["REVISED_BY"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'dateModified' ? 'dateModified' : null,
            "caption":      lang["DATE_REVISED"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'origBusinessUnit',
            "caption":      lang["ORIGINATING_BUSINESS_UNIT"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'businessUnit',
            "caption":      lang["BUSINESS_UNIT"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
    ]
    return columns;
}
}

