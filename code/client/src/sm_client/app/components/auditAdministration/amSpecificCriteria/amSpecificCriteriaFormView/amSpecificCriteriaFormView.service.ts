'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AmSpecificCriteriaHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amSpecificCriteriaHistRequestDTO.model';
import { AuditSpecificCriteriaUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/auditSpecificCriteriaUpdateRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class AmSpecificCriteriaFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    updateAmSpecificCriteria(params: AuditSpecificCriteriaUpdateRequestDTO) {
        return this.angularDataService.updateAmSpecificCriteria(params)
          .pipe(map(response => response.body));
      }

    getAmCriteriaDropDownInfo() {
        return this.angularDataService.getAmCriteriaDropDownInfo();
            .pipe(map(response => response.body));
    }

    getAmSpecificCriteriaHistory(params: AmSpecificCriteriaHistRequestDTO) {
        return this.angularDataService.getAmSpecificCriteriaHistory(params)
            .pipe(map(response => response.body));
    }

    getMemo(params : MemoRequestDTO) {
        return this.angularDataService.getMemo(params);
            .pipe(map(response => response.body));
    }

    getMemoText(params : MemoRequestDTO) {
        return this.angularDataService.getMemoText(params);
            .pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'amSpecificCriteriaFormViewGrid1',
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang['SPECIFIC_CRITERIA_CODE']
            },
            {
				"id":	'amSpecificCriteriaFormViewGrid2',
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'amSpecificCriteriaFormViewGrid3',
                "alignment": 'center',
                "dataField": 'critCodeOrder',
                "caption":   lang['DISPLAY_ORDER']
            },
            {
				"id":	'amSpecificCriteriaFormViewGrid4',
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang['SKILL_LEVEL']
            },
            {
				"id":	'amSpecificCriteriaFormViewGrid5',
                "alignment": 'center',
                "dataField": 'passFailRequired',
                "caption":   lang['PASS_OR_FAIL_REQUIRED']
            },
            {
				"id":	'amSpecificCriteriaFormViewGrid6',
                "alignment": 'center',
                "dataField": 'minScore',
                "caption":   lang['MINIMUM']
            },
            {
				"id":	'amSpecificCriteriaFormViewGrid7',
                "alignment": 'center',
                "dataField": 'maxScore',
                "caption":   lang['MAXIMUM']
            },
            {
				"id":	'amSpecificCriteriaFormViewGrid8',
                "alignment": 'center',
                "dataField": 'weight',
                "caption":   lang['WEIGHT']
            },
            {
				"id":	'amSpecificCriteriaFormViewGrid9',
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang['REVISION']
            },
            {
				"id":	'amSpecificCriteriaFormViewGrid10',
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED']
            },
            {
				"id":	'amSpecificCriteriaFormViewGrid11',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
				"id":	'amSpecificCriteriaFormViewGrid12',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ]
        return columns;
    }
}

