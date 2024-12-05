import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { MemoResponseDTO } from "src/sm_client/app/common/dataservice/dto/memoResponseDTO.model";
import { NcPwadmin } from "src/sm_client/app/common/dataservice/domain/ncPwadmin.model";
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";
import { NonconformanceTaskLoadRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceTaskLoadRequestDTO.model";
import { NcTaskPlanUpdateDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanUpdateDTO.model";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { ExtendedNonconform } from "../nonconformanceCommon.controller";
import { viewMoreViewLessFeature } from 'src/sm_client/app/utils/tipUtils';
import { Observable } from "rxjs";
import { ValidationAssignToDataResponseDTO } from "src/sm_client/app/common/dataservice/dto/validationAssignToDataResponseDTO.model";
import { TaskPlanEmailRequestDTO } from "src/sm_client/app/common/dataservice/dto/TaskPlanEmailRequestDTO.model";

@Injectable({
    providedIn: "root"
})
export class NcTaskPlanService {
    memoTextCache: Map<string, MemoResponseDTO>
    constructor(private angularDataService: AngularDataService) {
        this.memoTextCache = new Map();
    }

    getMemoText(request: MemoRequestDTO) {
        let key = JSON.stringify(request);
        if (this.memoTextCache.has(key)) {
            return Promise.resolve(this.memoTextCache.get(key));
        } else {
            return firstValueFrom(this.angularDataService.getMemo(request).pipe(map(result => result.body))).then(result => {
                this.memoTextCache.set(key, result);
                return result;
            });
        }
    }

    saveNcTaskPlans(request: NcTaskPlanUpdateDTO, hideLoadPanel: boolean = false) {
        return this.angularDataService.saveNcTaskPlans(request, hideLoadPanel).pipe(map(result => result.body));
    }

    ncTaskPlanGridData(request: NonconformanceTaskLoadRequestDTO) {
        return this.angularDataService.nonconformanceTaskLoad(request).pipe(map(result => result.body));
    }

    getTaskPlanTemplate(request: NcBaseDTO) {
        return this.angularDataService.getNcTaskPlanTemplate(request).pipe(map(result => result.body));
    }

    validateAssignToDataForNc(request: NcBaseDTO): Observable<ValidationAssignToDataResponseDTO> {
        return this.angularDataService.validateAssignToData(request);
    }

    getTaskPlanGridColumns(lang: Map<string, string>, ncPwAdmin: NcPwadmin, userId: string, ncRecord: ExtendedNonconform): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'taskCode',
                "caption":      lang["TASK_CODE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'taskDesc',
                "caption":      lang["TASK_CODE_DESC"],
                "allowEditing": ncPwAdmin.allowEditDescTaskPlan == 'T',
                "cssClass":     (ncPwAdmin.allowEditDescTaskPlan == 'F') ? 'readonly' : ''
            },
            {
                "alignment":        'center',
                "dataField":        'taskSequence',
                "caption":          lang["TASK_SEQUENCE"],
                "allowEditing":     ncPwAdmin?.allowTaskPlanSequence == "T",
                "editCellTemplate": "taskSequenceEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'ncLetter',
                "caption":      lang["NC_LETTER"],
                "calculateCellValue":  (data) => {
                    let cellvalue = data.ncLetter ? data.ncLetter : "Z";
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'taskComplete',
                "caption":            lang["TASK_COMPLETE"],
                "dataType":           'boolean',
                "calculateCellValue":  (data) => {
                    let cellvalue = (data.taskComplete == "T" || data.taskComplete == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    rowData.dateCompleted = (newValue == 'T') ? dateToFrmtDate(new Date()) : null;
                    rowData.completedBy = (newValue == 'T') ? userId : null;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'inspectComplete',
                "caption":            lang["INSP_COMPLETE"],
                "dataType":           'boolean',
                "calculateCellValue":  (data) => {
                    let cellvalue = (data.inspectComplete == 'T' || data.inspectComplete == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    rowData.dateInspected = (newValue == 'T') ? dateToFrmtDate(new Date()) : null;
                    rowData.inspectedBy = (newValue == 'T') ? userId : null;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":    'center',
                "dataField":    'skillLevel',
                "caption":      lang["SKILL_LEVEL"],
                "allowEditing": false,
                "cssClass":     'readonly'

            },
            {
                "alignment":    'center',
                "dataField":    'assignTo',
                "caption":      lang["ASSIGNED_TO"],
                "allowEditing": ncPwAdmin.allowEditAssignedTo == "T",
                "cellTemplate": "assignToViewTemplate",
                "editCellTemplate": "assignToEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'dateCompleted',
                "caption":      lang["DATE_COMPLETED"],
                "dataType":     "date",
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateInspected',
                "caption":      lang["DATE_INSPECTED"],
                "dataType":     "date",
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateActionDue',
                "caption":      lang["DATE_ACTION_DUE"],
                "dataType":     "date"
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
                "caption":      lang["DATE_EXTENDED"],
                "dataType":     "date",
                "setCellValue": function (rowData, value, currentRowData) {
                    rowData.isDateExtendedUpdated = true;
                    this.defaultSetCellValue(rowData, value, currentRowData);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'completedBy',
                "caption":      lang["COMPLETED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'inspectedBy',
                "caption":      lang["INSPECTED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang["DATE_MODIFIED"],
                "dataType":     "date",
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang["MODIFIED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'taskPlanType',
                "caption":      "Task Plan Type",
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'revision',
                "caption":      lang["REVISION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'extendedBy',
                "caption":      lang["EXTENDED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'nextEscDate',
                "caption":      lang["NEXT_ESC_DATE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'lastEscLoginid',
                "caption":      lang["LAST_ESC_LOGINID"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'isTaskPlanTextRevised',
                "caption":            lang["IS_TASK_PLAN_TEXT_REVISED"],
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.isTaskPlanTextRevised == "T" || data.isTaskPlanTextRevised == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'isResultTextRevised',
                "caption":            lang["IS_RESULT_TEXT_REVISED"],
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.isResultTextRevised == "T" || data.isResultTextRevised == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'preventPriorTaskEditSeq',
                "caption":      lang["PREVENT_PRIOR_TASK_EDIT_SEQ"],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    getNcTaskCodesGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   lang["TASK_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'taskDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang["SKILL_LEVEL"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateUpperColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'ncTaskPlanTemplateUpper.templateName',
                "caption":   lang["TASK_PLAN_TEMPLATES_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncTaskPlanTemplateUpper.templateDesc',
                "caption":   lang["TASK_PLAN_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncTaskPlanTemplateUpper.businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateLowerColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   lang["TASK_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'taskDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                "caption":   lang["TASK_SEQUENCE"]
            },
            {
                "alignment": 'center',
                "dataField": 'taskSquence',
                "caption":   lang["TASK_SEQUENCE"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }

    getNcData(data) {
        let userData = this.angularDataService.getUser().getUserData();
        let request: NonconformanceGetRequestDTO = {
            "loginId":        userData.loginId,
            "businessUnit":   userData.businessUnit,
            "ncsn":           data.ncsn,
            "ncnumber":       data.ncNumber,
            "securityGroups": userData.securityGroups,
        };
        return this.angularDataService.getNcRecord(request).pipe(map(result => result.body));
    }

    sendTaskPlanAssignEmails(request: TaskPlanEmailRequestDTO, hideLoadPanel: boolean = false) {
        return this.angularDataService.sendTaskPlanAssignEmails(request, hideLoadPanel).pipe(map(result => result.body));
    }
}
