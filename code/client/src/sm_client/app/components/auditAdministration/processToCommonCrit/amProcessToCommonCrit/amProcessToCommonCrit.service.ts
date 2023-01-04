// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import {TipGridColumn} from "../../../tipBasicComponents/grid/grid.types";
import {map} from "rxjs/operators";
import {AmProcessToCritSaveOrUpdateRequestDTO} from "../../../../common/dataservice/dto/amProcessToCritSaveOrUpdateRequestDTO.model";
import {GetAmProcessCodesToCommonCritListRequestDTO} from "../../../../common/dataservice/dto/getAmProcessCodesToCommonCritListRequestDTO.model";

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
                alignment: 'center',
                dataField: 'critCode',
                caption:    lang['COMMON_CRITERIA_CODE'],
                "cellTemplate": "commonCriteriaViewTemplate",
                "editCellTemplate": "commonCriteriaEditTemplate"
            },
            {
                alignment: 'center',
                dataField: 'critDesc',
                caption:    lang['DESCRIPTION'],
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'critCodeOrder',
                caption:    lang['DISPLAY_ORDER'],
            },
            {
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption:    lang['ORIGINATING_BUSINESS_UNIT'],
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:    lang['BUSINESS_UNIT'],
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption:    lang['DATE_REVISED'],
                dataType: 'date',
                format: 'M/d/yyyy',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption:    lang['REVISED_BY'],
                allowEditing: false
            }
        ];
        return columns;
    }
}

