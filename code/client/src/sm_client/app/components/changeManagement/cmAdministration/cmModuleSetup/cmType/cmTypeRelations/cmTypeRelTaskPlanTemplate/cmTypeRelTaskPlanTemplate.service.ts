// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../../common/dataservice/angularDataService.service';
import { CmTypeRequestDTO } from '../../../../../../../common/dataservice/dto/cmTypeRequestDTO.model';
import { CmTypeTaskPlanTempRelUpdateSaveRequestDTO } from '../../../../../../../common/dataservice/dto/cmTypeTaskPlanTempRelUpdateSaveRequestDTO.model';
import { TipGridColumn } from '../../../../../../tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class CmTypeRelTaskPlanTemplateService implements RelationTabServiceInterface {
    constructor(public angularDataService: AngularDataService) { }

    getRelationRecordList(params: CmTypeRequestDTO) {
        return this.angularDataService.getCmTypeTaskPlanTempRelList(params).pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: CmTypeTaskPlanTempRelUpdateSaveRequestDTO) {
        return this.angularDataService.updateSaveCmTypeTaskPlanTempRelRecord(params).pipe(map(response => response.body));
    }

    deleteRelationRecord(params: CmTypeTaskPlanTempRelUpdateSaveRequestDTO) {
        return this.angularDataService.deleteCmTypeTaskPlanTempRelRecord(params).pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":        'center',
                "dataField":        'templateName',
                "caption":          lang['TASK_PLAN_TEMPLATE_NAME'],
                "cellTemplate":     "templateNameViewTemplate",
                "editCellTemplate": "templateNameEditTemplate",
                "validationRules" : [
                    {
                        "type":    "required",
                        "message": lang['ENTER_VALID_TASK_PLAN_TEMPLATE']
                    }
                ],
            },
            {
                "alignment":    'center',
                "dataField":    'templateDesc',
                "caption":      lang['DESCRIPTION'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang['ORIGINATING_BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}
