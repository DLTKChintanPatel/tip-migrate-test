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
export class NcTypeSetupTaskPlanTemplateService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getRelationRecordList(params) {
        // Use appropriate api call
        return this.angularDataService.getTaskPlanTemplateListForNcType(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params) {
        // Use appropriate api call
        return this.angularDataService.updateTaskPlanTemplateListForNcType(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params) {
        // Use appropriate api call
        return this.angularDataService.updateTaskPlanTemplateListForNcType(params)
            .pipe(map(response => response.body));
    }

    getDispositionCodeListForNcType(request) {
        return this.angularDataService.getDispositionCodeListForNcType(request)
            .pipe(map(response => response.body));
    }

    getTaskPlanTemplate(request) {
        return this.angularDataService.getNcTaskPlanTemplateList(request)
            .pipe(map(response => response.body));
    }

    getMemoText(request) {
        return this.angularDataService.getMemo(request)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang, domain) {
        // Populate with appropriate column configurations
        let columns: Array<TipGridColumn> = [
            {
				"id":	'ncTypeSetupTaskPlanTemplateGrid1',
                "alignment":    'center',
                "dataField":    'disposition',
                "allowEditing": true,
                "caption":      lang.DISPOSITION_CODE,
                "lookup": {
                    "dataSource": (options) => {
                        let dataSourceConfiguration = {
                            "store": domain.dispositionCodeList
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'disCode',
                    "displayExpr": 'disCode'
                }
            },
            {
                "alignment":    'center',
                "dataField":    'templateName',
                "allowEditing": true,
                "caption":      lang.TASK_PLAN_TEMPLATE_NAME,
                "cellTemplate": "templateNameViewTemplate",
                "editCellTemplate": "templateNameEditTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "allowEditing": false,
                "caption":      lang.DATE_REVISED,
                "dataType":     "date",
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang.REVISED_BY,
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

    getTaskPlanGridTemplateUpperColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'ncTypeSetupTaskPlanTemplateGrid2',
                "alignment": 'center',
                "dataField": 'ncTaskPlanTemplateUpper.templateName',
                "caption":   lang.TASK_PLAN_TEMPLATES_NAME
            },
            {
				"id":	'ncTypeSetupTaskPlanTemplateGrid3',
                "alignment": 'center',
                "dataField": 'ncTaskPlanTemplateUpper.templateDesc',
                "caption":   lang.TASK_PLAN_DESCRIPTION
            },
            {
				"id":	'ncTypeSetupTaskPlanTemplateGrid4',
                "alignment": 'center',
                "dataField": 'ncTaskPlanTemplateUpper.businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateLowerColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'ncTypeSetupTaskPlanTemplateGrid5',
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   lang.CORRECTIVE_ACTION_CODE
            },
            {
				"id":	'ncTypeSetupTaskPlanTemplateGrid6',
                "alignment": 'center',
                "dataField": 'taskDesc',
                "caption":   lang.CORRECTIVE_ACTION_CODE_DESC
            },
            {
				"id":	'ncTypeSetupTaskPlanTemplateGrid7',
                "alignment": 'center',
                "dataField": 'taskSequence',
                "caption":   lang.TASK_SEQUENCE
            },
            {
				"id":	'ncTypeSetupTaskPlanTemplateGrid8',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.TASK_SEQUENCE
            },
            {
				"id":	'ncTypeSetupTaskPlanTemplateGrid9',
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.TASK_SEQUENCE
            },
            {
				"id":	'ncTypeSetupTaskPlanTemplateGrid10',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }
}
