// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AmCommonCriteriaHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amCommonCriteriaHistRequestDTO.model';
import { AuditCommonCriteriaUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/auditCommonCriteriaUpdateRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class AmCommonCriteriaFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getAmCriteriaDropDownInfo() {
        return this.angularDataService.getAmCriteriaDropDownInfo().pipe(
            map(response => response.body)
        )
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params, false).pipe(
            map(response => response.body)
        );
    }

    saveAmCommonCriteria(params: AuditCommonCriteriaUpdateRequestDTO) {
        return this.angularDataService.updateAmCommonCriteria(params).pipe(
            map(response => response.body)
        );
    }

    getAmCommonCriteriaHistory(request: AmCommonCriteriaHistRequestDTO) {
        return this.angularDataService.getAmCommonCriteriaHistory(request);
    }

    getGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang['COMMON_CRITERIA_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'critCodeOrder',
                "caption":   lang['DISPLAY_ORDER']
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang['SKILL_LEVEL']
            },
            {
                "alignment": 'center',
                "dataField": 'passFailRequired',
                "caption":   lang['PASS_OR_FAIL_REQUIRED']
            },
            {
                "alignment": 'center',
                "dataField": 'minScore',
                "caption":   lang['MINIMUM']
            },
            {
                "alignment": 'center',
                "dataField": 'maxScore',
                "caption":   lang['MAXIMUM']
            },
            {
                "alignment": 'center',
                "dataField": 'weight',
                "caption":   lang['WEIGHT']
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang['REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ]
        return columns;
    }

            
}

