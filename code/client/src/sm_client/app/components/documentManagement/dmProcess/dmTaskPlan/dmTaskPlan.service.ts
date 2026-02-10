import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GTaskCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskCodeReqeustDTO.model';
import { GTaskLoadRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskLoadRequestDTO.model';
import { GTaskPLanTemplateListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPLanTemplateListRequestDTO.model';
import { GTaskPlanUpdateDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPlanUpdateDTO.model';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { AttachmentCopyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model';
import { viewMoreViewLessFeature } from 'src/sm_client/app/utils/tipUtils';

@Injectable({
    providedIn: 'root',
})
export class DmTaskPlanService {
    constructor(private angularDataService: AngularDataService) {
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params)
            .pipe(map(response => response.body));
    }

    saveGTaskPlans(params: GTaskPlanUpdateDTO, hideLoadPanel: boolean = false) {
        return this.angularDataService.saveGTaskPlans(params, hideLoadPanel)
            .pipe(map(response => response.body));
    }

    completeOrReopenTasks(params: GTaskPlanUpdateDTO) {
        return this.angularDataService.completeOrReopenTasks(params)
            .pipe(map(response => response.body));
    }

    getGTaskPlanGridData(params: GTaskLoadRequestDTO) {
        return this.angularDataService.loadGTask(params)
            .pipe(map(response => response.body));
    }

    getTaskPlanTemplate(params: GTaskPLanTemplateListRequestDTO) {
        return this.angularDataService.getGTaskPlanTemplates(params);
    }

    validateAssignToDataForDm(params: NcBaseDTO) {
        return this.angularDataService.validateAssignToData(params);
    }

    getDmTaskCodeList(params: GTaskCodeRequestDTO) {
        return this.angularDataService.getDmTaskCodeList(params)
            .pipe(map(response => response.body));
    }

    copyAttachments(params: AttachmentCopyRequestDTO) {
        return this.angularDataService.copyAttachments(params);
    }

    getTaskPlanGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   lang['TASK_CODE'],
                "cellTemplate": "taskCodeViewTemplate",
                "allowEditing": true,
                "editCellTemplate": "taskCodeEditTemplate"
            },
            {
                "alignment":   'center',
                "dataField":   'taskDesc',
                "caption":     lang['TASK_CODE_DESC'],
                "allowEditing": false,
                "cssClass":    'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'header',
                "caption":            lang['HEADER'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.header == 'T') ? true : false;
                    return cellvalue;
                },
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                "caption":   lang['TASK_SEQUENCE'],
                "allowEditing": true,
                "sortOrder": 'asc',
                "editCellTemplate": "taskSequenceEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'assignTo',
                "caption":      lang['ASSIGNED_TO'],
                "allowEditing": true,
                "cellTemplate": "assignToViewTemplate",
                "editCellTemplate": "assignToEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'dateActionDue',
                "caption":      lang['DATE_ACTION_DUE'],
                "dataType":     "date",
                "allowEditing": true
            },
            {
                "alignment":    'left',
                "dataField":    'reasonDateExtended',
                "caption":      lang['REASON_DATE_EXTENDED'],
                "allowEditing": false,
                cellTemplate: (container, options) => {
                    viewMoreViewLessFeature(container, options, "reasonDateExtended", 20);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dateExtended',
                "caption":      lang['DATE_EXTENDED'],
                "dataType":     "date",
                "allowEditing": true,
                "setCellValue": function (rowData, value, currentRowData) {
                    rowData.isDateExtendedUpdated = true;
                    this.defaultSetCellValue(rowData, value, currentRowData);
                }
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
                "dataField":    'dateVerified',
                "caption":      lang['DATE_COMPLETED'],
                "dataType":     "date",
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'verifiedBy',
                "caption":      lang['COMPLETED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang['DATE_MODIFIED'],
                "dataType":     "date",
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['MODIFIED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    getDmTaskCodesGridColumns(lang: Map<string, string>): TipGridColumn[] {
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
                "caption":   lang['TASK_PLAN_TEMPLATES_NAME']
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

    sendTaskPlanAssignEmails(request) {
        return this.angularDataService.sendTaskPlanAssignEmails(request).pipe(map(result => result.body));
    }
}
