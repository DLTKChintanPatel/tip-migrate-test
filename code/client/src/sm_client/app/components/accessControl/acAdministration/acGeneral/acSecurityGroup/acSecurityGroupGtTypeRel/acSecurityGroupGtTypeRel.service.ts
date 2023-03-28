// LINT_TAG A925F8FF252CB922D0F1A4B858BED5B6D8FF3CD6E27505A9198FC688058B6621
'use strict';
import { Injectable } from '@angular/core';
import $log from 'hlog';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class AcSecurityGroupGtTypeRelService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns ( lang : Map<string, string>, userData) {
        let columns : Array<TipGridColumn>  = [
            {
                "alignment":     'center',
                "dataField":     'gtype',
                "caption":       lang["TOOL_TYPE"],
                //"validationRules": [{ type: "required" }],
                "customizeText": (e) => e.value ? e.value.toString().toUpperCase() : "",
            },
            {
                "alignment":     'center',
                "dataField":     'stockRoom',
                "caption":       lang["STOCK_ROOM"],
                //"validationRules": [{ type: "required" }],
                "customizeText": (e) => e.value ? e.value.toString().toUpperCase() : "",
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
