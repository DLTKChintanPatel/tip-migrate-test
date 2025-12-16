'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CmTaskPlanListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTaskPlanListRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GTaskCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskCodeReqeustDTO.model';
import { GTaskPLanTemplateListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPLanTemplateListRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { CmTaskPlanSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTaskPlanSaveRequestDTO.model';
import { CmTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeRequestDTO.model';
import { viewMoreViewLessFeature } from 'src/sm_client/app/utils/tipUtils';
import { CmTaskPlanComponent } from './cmTaskPlan.component';

@Injectable({
    providedIn: 'root',
})
export class CmTaskPlanService {
    constructor(public angularDataService: AngularDataService) { }

    validateAssignToData(params: NcBaseDTO) {
        return this.angularDataService.validateAssignToData(params);
    }

    getCmTaskCodeList(params: GTaskCodeRequestDTO) {
        return this.angularDataService.getDmTaskCodeList(params).pipe(map(response => response.body));
    }

    getCmTaskPlanTemplateList(params: GTaskPLanTemplateListRequestDTO) {
        return this.angularDataService.getGTaskPlanTemplates(params);
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(map(response => response.body));
    }

    saveCmTaskPlans(params: CmTaskPlanSaveRequestDTO) {
        return this.angularDataService.saveCmTaskPlans(params).pipe(map(response => response.body));
    }

    getCmTaskPlanList(params: CmTaskPlanListRequestDTO) {
        return this.angularDataService.getCmTaskPlanList(params).pipe(map(response => response.body));
    }

    getCmTypeTaskPlanTempRelList(params: CmTypeRequestDTO) {
        return this.angularDataService.getCmTypeTaskPlanTempRelList(params).pipe(map(response => response.body));
    }

    sendTaskPlanAssignEmails(request) {
        return this.angularDataService.sendTaskPlanAssignEmails(request).pipe(map(response => response.body));
    }

    getCmTaskCodeGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   lang['TASK_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'taskDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateUpperColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'gtaskPlanTemplateUpper.templateName',
                "caption":   lang['TASK_PLAN_TEMPLATE_NAME']
            },
            {
                "alignment": 'center',
                "dataField": 'gtaskPlanTemplateUpper.templateDesc',
                "caption":   lang['TASK_PLAN_DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'gtaskPlanTemplateUpper.businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateLowerColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   lang['TASK_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'taskDesc',
                "caption":   lang['TASK_CODE_DESC']
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                "caption":   lang['TASK_SEQUENCE']
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }

    getCmTaskPlanGridColumns(self: CmTaskPlanComponent): TipGridColumn[] {
        const lang: Map<string, string> = self.vari[0];
        let columns: TipGridColumn[] = [
            {
                "alignment":        'center',
                "dataField":        'taskCode',
                "caption":          lang['TASK_CODE'],
                "allowEditing":     true,
                "cellTemplate":     "taskCodeViewTemplate",
                "editCellTemplate": "taskCodeEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'taskDesc',
                "caption":      lang['TASK_CODE_DESC'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":     'center',
                "dataField":     'percentComplete',
                "caption":       lang['PERCENT_COMPLETE'],
                "allowEditing":  true,
                "dataType":      "number",
                "editorOptions": {
                    "min": 0,
                    "max": 100
                }
            },
            {
                "alignment":        'center',
                "dataField":        'taskSequence',
                "caption":          lang['TASK_SEQUENCE'],
                "allowEditing":     true,
                "editCellTemplate": "taskSequenceEditTemplate"
            },
            {
                "alignment":        'center',
                "dataField":        'assignTo',
                "caption":          lang['ASSIGNED_TO'],
                "cellTemplate":     "assignToViewTemplate",
                "editCellTemplate": "assignToEditTemplate"
            },
            {
                "alignment": 'center',
                "dataField": 'daysRequired',
                "caption":   lang['DAYS_REQUIRED']
            },
            {
                "alignment": 'center',
                "dataField": 'dateActionDue',
                "caption":   lang['DATE_ACTION_DUE'],
                "dataType":  "date"
            },
            {
                "alignment": 'center',
                "dataField": 'dateExtended',
                "caption":   lang['DATE_EXTENDED'],
                "dataType":  "date",
                "setCellValue": function (rowData, value, currentRowData) {
                    self.isModified = true;
                    this.defaultSetCellValue(rowData, value, currentRowData);
                }
            },
            {
                "alignment":    'left',
                "dataField":    'reasonDateExtended',
                "caption":      lang["REASON_DATE_EXTENDED"],
                "allowEditing": false,
                cellTemplate: (container, options) => {
                    viewMoreViewLessFeature(container, options, "reasonDateExtended", 20);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "caption":   lang['DATE_COMPLETED'],
                "dataType":  "date"
            },
            {
                "alignment":    'center',
                "dataField":    'completedBy',
                "caption":      lang['COMPLETED_BY'],
                "cssClass":     'readonly',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'nextEscDate',
                "caption":      lang['NEXT_ESC_DATE'],
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType":     'date'
            },
            {
                "alignment":    'center',
                "dataField":    'lastEscLoginid',
                "caption":      lang['LAST_ESC_LOGINID'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'extendedBy',
                "caption":      lang['EXTENDED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'revision',
                "caption":      lang['REVISION'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang['DATE_REVISED'],
                "dataType":     'date',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'isTaskPlanTextRevised',
                "caption":            lang['IS_TEXT_REVISED'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.isTaskPlanTextRevised == 'T') ? true : false;
                    return cellvalue;
                },
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}