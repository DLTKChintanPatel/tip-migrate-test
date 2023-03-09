// LINT_TAG BE11A4B1065568A7B722E39D6FFE82120706B1710566F5710C717740D8EA350D
'use strict';
import { Injectable } from '@angular/core';
import $log from 'hlog';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class AcSecurityGroupDispCdRelService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns ( lang : Map<string, string>, userData) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment":     'center',
                "dataField":     'disCode',
                "caption":       lang["DISPOSITION_CODE"],
                //"validationRules": [{ type: "required" }],
                "customizeText": (e) => e.value ? e.value.toString().toUpperCase() : "",
                "cellTemplate": "disCodeViewTemplate",
                "editCellTemplate": "disCodeEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'dispCdDesc',
                "caption":      lang["DESCRIPTION"],
                "allowEditing": false,
                "cssClass":     'readonly'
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
            }
        ];
        return columns;
    }

}

