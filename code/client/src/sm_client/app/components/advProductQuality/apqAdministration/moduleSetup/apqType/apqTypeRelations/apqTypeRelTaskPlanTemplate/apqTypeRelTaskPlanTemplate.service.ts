// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class ApqTypeRelTaskPlanTemplateService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getRelationRecordList(params) {
        // Use appropriate api call
        return this.angularDataService.getApqTypeTaskPlanTempRelList(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params) {
        return this.angularDataService.updateSaveApqTypeTaskPlanTempRelRecord(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params) {
        return this.angularDataService.deleteApqTypeTaskPlanTempRelRecord(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'apqTypeRelTaskPlanTemplateGrid1',
                "alignment": 'center',
                "dataField": 'templateName',
                "caption":   lang.TASK_PLAN_TEMPLATE_NAME,
                "cellTemplate": "templateNameViewTemplate",
                "editCellTemplate": "templateNameEditTemplate",
            },
            {
				"id":	'apqTypeRelTaskPlanTemplateGrid2',
                "alignment":    'center',
                "dataField":    'templateDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'apqTypeRelTaskPlanTemplateGrid3',
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'apqTypeRelTaskPlanTemplateGrid4',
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
