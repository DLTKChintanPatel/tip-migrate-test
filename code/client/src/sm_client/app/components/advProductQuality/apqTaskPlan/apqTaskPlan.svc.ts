import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApqTypeHist } from "src/sm_client/app/common/dataservice/domain/apqTypeHist.model";
import { ApqTaskPlanListRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqTaskPlanListRequestDTO.model";
import { ApqTaskPlanSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqTaskPlanSaveRequestDTO.model";
import { ApqTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqTypeRequestDTO.model";
import { GTaskCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/gTaskCodeReqeustDTO.model";
import { GTaskPLanTemplateListRequestDTO } from "src/sm_client/app/common/dataservice/dto/gTaskPLanTemplateListRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { viewMoreViewLessFeature } from "src/sm_client/app/utils/tipUtils";
import { ApqTaskPlanComponent } from "./apqTaskPlan.component";
@Injectable({
    providedIn: "root"
})
export class ApqTaskPlanService {
    constructor(private angularDataService: AngularDataService) {
    }

    getApqTaskCodeGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   lang.TASK_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'taskDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateUpperColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'gtaskPlanTemplateUpper.templateName',
                "caption":   lang.TASK_PLAN_TEMPLATE_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'gtaskPlanTemplateUpper.templateDesc',
                "caption":   lang.TASK_PLAN_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'gtaskPlanTemplateUpper.businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateLowerColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   lang.TASK_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'taskDesc',
                "caption":   lang.TASK_CODE_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                "caption":   lang.TASK_SEQUENCE
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getApqTaskPlanGridColumns (self: ApqTaskPlanComponent, apqType: ApqTypeHist) {
        const lang = self.vari[0];

        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'taskCode',
                "caption":      lang.TASK_CODE,
                "allowEditing": true,
                "cellTemplate": "taskCodeViewTemplate",
                "editCellTemplate": "taskCodeEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'taskDesc',
                "caption":      lang.TASK_CODE_DESC,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'isHeader',
                "caption":            lang.HEADER,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.isHeader == 'T') ? true : false;
                    return cellvalue;
                },
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":     'center',
                "dataField":     'percentComplete',
                "caption":       lang.PERCENT_COMPLETE,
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
                "caption":          lang.TASK_SEQUENCE,
                "allowEditing":     true,
                "editCellTemplate": "taskSequenceEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'riskAssessmentLevel',
                "caption":      lang.RISK_ASSESSMENT_LEVEL,
                "allowEditing": false,
                "cellTemplate": "riskLevelViewTemplate",
                "editCellTemplate": "riskLevelEditTemplate"
            },
            {
                "alignment":          'center',
                "dataField":          'riskAssessmentReq',
                "caption":            lang.RISK_ASSESMENT_REQUIRED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.riskAssessmentReq == 'T') ? true : false;
                    return cellvalue;
                },
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'assignTo',
                "caption":      lang.ASSIGNED_TO,
                "cellTemplate": "assignToViewTemplate",
                "editCellTemplate": "assignToEditTemplate"
            },
            {
                "alignment": 'center',
                "dataField": 'scheduledStartDate',
                "caption":   lang.SCHEDULED_START_DATE,
                "dataType":  "date"
            },
            {
                "alignment": 'center',
                "dataField": 'daysRequired',
                "caption":   lang.DAYS_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'dateActionDue',
                "caption":   lang.DATE_ACTION_DUE,
                "dataType":  "date"
            },
            {
                "alignment": 'center',
                "dataField": 'dateExtended',
                "caption":   lang.DATE_EXTENDED,
                "dataType":  "date",
                "setCellValue": function (rowData, value, currentRowData) {
                    self.isModified = true;
                    this.defaultSetCellValue(rowData, value, currentRowData);
                }
            },
            {
                "alignment":    'left',
                "dataField":    'reasonDateExtended',
                "caption":      lang.REASON_DATE_EXTENDED,
                "allowEditing": false,
                cellTemplate: (container, options) => {
                    viewMoreViewLessFeature(container, options, "reasonDateExtended", 20);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "caption":   lang.DATE_COMPLETED,
                "dataType":  "date"
            },
            {
                "alignment": 'center',
                "dataField": 'completedBy',
                "caption":   lang.COMPLETED_BY
            },
            {
                "alignment":    'center',
                "dataField":    'nextEscDate',
                "caption":      lang.NEXT_ESC_DATE,
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType":     'date'
            },
            {
                "alignment":    'center',
                "dataField":    'lastEscLoginid',
                "caption":      lang.LAST_ESC_LOGINID,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'extendedBy',
                "caption":      lang.EXTENDED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'revision',
                "caption":      lang.REVISION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "dataType":     'date',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'isTaskPlanTextRevised',
                "caption":            lang.IS_TEXT_REVISED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.isTaskPlanTextRevised == 'T') ? true : false;
                    return cellvalue;
                },
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    "center",
                "dataField":    'scheduleStatus',
                "caption":      lang.SCHEDULE_STATUS,
                "allowEditing": apqType && apqType.scheduleAutomation == "M",
                "cellTemplate": function ( cellElement, options ) {
                    const container = $(cellElement);
                    container[0].innerText = options.data.scheduleStatus;
                    if (isNullOrEmpty(options.data.dateCompleted)) {
                        if (options.data.scheduleStatus == 'Pending') {
                            container.addClass('tip-yellow-background');
                        } else if (options.data.scheduleStatus == 'Late') {
                            container.addClass('tip-red-background');
                        }
                    }
                }
            },
            {
                "alignment":          'center',
                "dataField":          'approvalRequired',
                "caption":            lang.APPROVAL_REQUIRED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.approvalRequired == 'T') ? true : false;
                    return cellvalue;
                },
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'approvedBy',
                "dataType":     'string',
                "caption":      lang.APPROVED_BY,
                "cellTemplate": "approvedByViewTemplate",
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateApproved',
                "caption":      lang.DATE_APPROVED,
                "dataType":     'datetime',
                "allowEditing": false,
                "cssClass":     'readonly'
            }];
        return columns;
    }

    validateAssignToData ( request: NcBaseDTO ) {
        return this.angularDataService.validateAssignToData(request);
    }

    getApqTaskCodeList(request: GTaskCodeRequestDTO) {
        return this.angularDataService.getDmTaskCodeList(request).pipe( map(result => result.body));
    }

    getApqTaskPlanTemplateList(request: GTaskPLanTemplateListRequestDTO) {
        return this.angularDataService.getGTaskPlanTemplates(request);
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemo(request).pipe( map(result => result.body));
    }

    saveApqTaskPlans(request: ApqTaskPlanSaveRequestDTO) {
        return this.angularDataService.saveApqTaskPlans(request).pipe( map(result => result.body));
    }

    getApqTaskPlanList ( request: ApqTaskPlanListRequestDTO ) {
        return this.angularDataService.getApqTaskPlanList( request ).pipe( map( result => result.body ));
    }

    getApqTypeTaskPlanTempRelList(request: ApqTypeRequestDTO) {
        return this.angularDataService.getApqTypeTaskPlanTempRelList(request).pipe( map(result => result.body));
    }

    sendTaskPlanAssignEmails ( request ) {
        return this.angularDataService.sendTaskPlanAssignEmails( request ).pipe(map(result => result.body));
    }
}