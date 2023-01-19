// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GetRiClauseToCommonCritListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getRiClauseToCommonCritListRequestDTO.model';
import { RiClauseToCritSaveOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riClauseToCritSaveOrUpdateRequestDTO.model';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class RiClauseToCommonCritService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    riClauseToCommonCritSaveOrUpdate(params: RiClauseToCritSaveOrUpdateRequestDTO) {
        return this.angularDataService.riClauseToCommonCritSaveOrUpdate(params).pipe(
            map(response => response.body)
        );
    }

    getRiClauseToCommonCritRelList(params: GetRiClauseToCommonCritListRequestDTO) {
        return this.angularDataService.getRiClauseToCommonCritRelList(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang["COMMON_CRITERIA_CODE"],
                "cellTemplate": "critCodeViewTemplate",
                "editCellTemplate": "critCodeEditTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang["DESCRIPTION"],
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'critCodeOrder',
                "caption":   lang["DISPLAY_ORDER"],
                "sortOrder": 'asc',
                "cssClass":  'readonly',
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCertify',
                "caption":   lang["CERTIFIED"],
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption":   lang["WAREHOUSE"],
                "cellTemplate": "wareHouseViewTemplate",
                "editCellTemplate": "wareHouseEditTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'origBusinessUnit',
                "caption":   lang["ORIGINATING_BUSINESS_UNIT"],
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"],
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang["DATE_REVISED"],
                "dataType":  'date',
                "format":    'M/d/yyyy',
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang["REVISED_BY"],
                "cssClass":  'readonly'
            }
        ]
        return columns;
    }
}

