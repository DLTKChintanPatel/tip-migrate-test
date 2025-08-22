// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {map} from "rxjs/operators";
import {AmProcessToCritSaveOrUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/amProcessToCritSaveOrUpdateRequestDTO.model";
import {GetAmProcessCodesToCommonCritListRequestDTO} from "src/sm_client/app/common/dataservice/dto/getAmProcessCodesToCommonCritListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
  
export class AmProcessToCommonCritService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveProcessToCommonCritData(params : AmProcessToCritSaveOrUpdateRequestDTO){
        return this.angularDataService.saveProcessToCommonCritData(params)
            .pipe(map(response => response.body));
    }

    getAmProcessToCommonCriteriaList(params : GetAmProcessCodesToCommonCritListRequestDTO){
        return this.angularDataService.getAmProcessToCommonCriteriaList(params)
            .pipe(map(response => response.body));
    }

    getProcessToCommonCritListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'amProcessToCommonCritGrid1',
                alignment: 'center',
                dataField: 'critCode',
                caption:    lang['COMMON_CRITERIA_CODE'],
                "cellTemplate": "commonCriteriaViewTemplate",
                "editCellTemplate": "commonCriteriaEditTemplate"
            },
            {
				"id":	'amProcessToCommonCritGrid2',
                alignment: 'center',
                dataField: 'critDesc',
                caption:    lang['DESCRIPTION'],
                allowEditing: false
            },
            {
				"id":	'amProcessToCommonCritGrid3',
                alignment: 'center',
                dataField: 'critCodeOrder',
                caption:    lang['DISPLAY_ORDER'],
            },
            {
				"id":	'amProcessToCommonCritGrid4',
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption:    lang['ORIGINATING_BUSINESS_UNIT'],
                allowEditing: false
            },
            {
				"id":	'amProcessToCommonCritGrid5',
                alignment: 'center',
                dataField: 'businessUnit',
                caption:    lang['BUSINESS_UNIT'],
                allowEditing: false
            },
            {
				"id":	'amProcessToCommonCritGrid6',
                alignment: 'center',
                dataField: 'dateModified',
                caption:    lang['DATE_REVISED'],
                dataType: 'date',
                format: 'M/d/yyyy',
                allowEditing: false
            },
            {
				"id":	'amProcessToCommonCritGrid7',
                alignment: 'center',
                dataField: 'whoModified',
                caption:    lang['REVISED_BY'],
                allowEditing: false
            }
        ];
        return columns;
    }
}

