// LINT_TAG 5484426B37BCE9F795727F523AC6C736F092EDB0A3216F1084172B3C94F09F2E
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { CmTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeRequestDTO.model';
import { CmTypeTaskPlanTempRelUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeTaskPlanTempRelUpdateSaveRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class CmTypeRelTaskPlanTemplateService {
    constructor (private angularDataService: AngularDataService) {}

    getCmTypeTaskPlanTempRelList(params: CmTypeRequestDTO) {
        return this.angularDataService.getCmTypeTaskPlanTempRelList(params).pipe(map(response => response.body));
    }

    updateSaveCmTypeTaskPlanTempRelRecord(params: CmTypeTaskPlanTempRelUpdateSaveRequestDTO) {
        return this.angularDataService.updateSaveCmTypeTaskPlanTempRelRecord(params).pipe(map(response => response.body));
    }

    deleteCmTypeTaskPlanTempRelRecord(params: CmTypeTaskPlanTempRelUpdateSaveRequestDTO) {
        return this.angularDataService.deleteCmTypeTaskPlanTempRelRecord(params).pipe(map(response => response.body));
    }

    getGridColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'templateName',
                "caption":   lang.TASK_PLAN_TEMPLATE_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'templateDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}