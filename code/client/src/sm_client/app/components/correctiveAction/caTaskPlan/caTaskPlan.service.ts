import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CaPwadmin } from "src/sm_client/app/common/dataservice/domain/caPwadmin.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { MemoResponseDTO } from "src/sm_client/app/common/dataservice/dto/memoResponseDTO.model";
import { firstValueFrom } from "../../../utils/observableUtils";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { CaData } from "../correctiveAction.domain";
import { viewMoreViewLessFeature } from 'src/sm_client/app/utils/tipUtils';

@Injectable({
    providedIn: "root"
})
export class CaTaskPlanService {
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

    caTaskPlanGridData ( request ) {
        return this.angularDataService.getCaTaskPlans( request ).pipe(map(result => result.body));
    }

    saveTaskPlans ( request, hideLoadPanel ) {
        return this.angularDataService.saveTaskPlans( request, hideLoadPanel ).pipe(map(result => result.body));
    }

    getTaskPlanTemplate ( request ) {
        return this.angularDataService.getCaTaskPlanTemplate( request ).pipe(map(result => result.body));
    }

    validateAssignToData ( request ) {
        return this.angularDataService.validateAssignToData(request);
    }

    sendTaskPlanAssignEmails ( request ) {
        return this.angularDataService.sendTaskPlanAssignEmails( request ).pipe(map(result => result.body));
    }

    getTaskPlanGridColumns(lang: Map<string, string>, caData: CaData, caPwAdmin: CaPwadmin, caRecord): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'correctCode',
                "caption":      lang["CORRECTIVE_ACTION_CODE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'correctLongDesc',
                "caption":      lang["CORRECTIVE_ACTION_CODE_DESCRIPTION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'caLetter',
                "caption":      lang["CA_LETTER"],
                "cssClass":     ( caData.caTypes?.consolidateTaskPlan === 'T' && caRecord.caStatus === 'WCA' ) ? '' : 'readonly',
                "allowEditing": ( caData.caTypes?.consolidateTaskPlan === 'T' && caRecord.caStatus === 'WCA' ) ? true : false
            },
            {
                "alignment":    'center',
                "dataField":    'taskSequence',
                "caption":      lang["TASK_SEQUENCE"],
                "allowEditing": caPwAdmin.allowTaskPlanSequence === 'T' ? true : false,
                "sortOrder":    'asc'
            },
            {
                "alignment": 'center',
                "dataField": 'correctOrPrevent',
                "caption":   lang["CORRECT_OR_PREVENT"],
                "allowEditing": ((caRecord.caStatus === 'WFL' && caPwAdmin.alwEditTaskPlanFlw === 'T') || (caRecord.caStatus === 'WCA')) ? true : false
            },
            {
                "alignment":    'center',
                "dataField":    'assignTo',
                "caption":      lang["ASSIGNED_TO"],
                "cellTemplate": "assignToViewTemplate",
                "editCellTemplate": "assignToEditTemplate",
                "allowEditing": ((caRecord.caStatus === 'WFL' && caPwAdmin.alwEditTaskPlanFlw === 'T') || (caRecord.caStatus === 'WCA')) ? true : false
            },
            {
                "alignment":    'center',
                "dataField":    'daysRequired',
                "caption":      lang["DAYS_REQUIRED"],
                "cssClass":     caData?.caTypes?.calcWflDueWithDefFlwDays === 'F' && ((caRecord.caStatus === 'WFL' && caPwAdmin.alwEditTaskPlanFlw === 'T') || (caRecord.caStatus === 'WCA')) ? '' : 'readonly',
                "allowEditing": caData?.caTypes?.calcWflDueWithDefFlwDays === 'F' && ((caRecord.caStatus === 'WFL' && caPwAdmin.alwEditTaskPlanFlw === 'T') || (caRecord.caStatus === 'WCA')) ? true : false
            },
            {
                "alignment": 'center',
                "dataField": 'dateActionDue',
                "caption":   lang["DATE_ACTION_DUE"],
                "dataType":  "date",
                "allowEditing": ((caRecord.caStatus === 'WFL' && caPwAdmin.alwEditTaskPlanFlw === 'T') || (caRecord.caStatus === 'WCA')) ? true : false
            },
            {
                "alignment": 'center',
                "dataField": 'dateExtended',
                "caption":   lang["DATE_EXTENDED"],
                "dataType":  "date",
                "allowEditing": ((caRecord.caStatus === 'WFL' && caPwAdmin.alwEditTaskPlanFlw === 'T') || (caRecord.caStatus === 'WCA')) ? true : false,
                "setCellValue": function (rowData, value, currentRowData) {
                    rowData.isDateExtendedUpdated = true;
                    this.defaultSetCellValue(rowData, value, currentRowData);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dateVerified',
                "dataType":     "date",
                "caption":      lang["DATE_COMPLETED"],
                "cssClass":     ( caPwAdmin?.alwEditTaskPlanFlw === 'T' && caData?.caTypes?.editTaskPlanDateComplete === 'T' && caRecord.caStatus === 'WFL' ) ? '' : 'readonly',
                "allowEditing": ( caPwAdmin?.alwEditTaskPlanFlw === 'T' && caData?.caTypes?.editTaskPlanDateComplete === 'T' && caRecord.caStatus === 'WFL' ) ? true : false
            },
            {
                "alignment":    'center',
                "dataField":    'verifiedBy',
                "caption":      lang["COMPLETED_BY"],
                "cssClass":     ( caPwAdmin.alwEditTaskPlanFlw === 'T' && caData?.caTypes?.editTaskPlanDateComplete === 'T' && caRecord.caStatus === 'WFL' ) ? '' : 'readonly',
                "allowEditing": ( caPwAdmin.alwEditTaskPlanFlw === 'T' && caData?.caTypes?.editTaskPlanDateComplete === 'T' && caRecord.caStatus === 'WFL' ) ? true : false,
                "cellTemplate": "completeByViewTemplate",
                "editCellTemplate": "completeByEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'nextEscDate',
                "caption":      lang["NEXT_ESC_DATE"],
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType":     'date'
            },
            {
                "alignment":    'center',
                "dataField":    'lastEscLoginid',
                "caption":      lang["LAST_ESC_LOGINID"],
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
                "dataField":    'revision',
                "caption":      lang["REVISION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang["DATE_REVISED"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang["REVISED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'isTaskPlanTextRevised',
                "caption":      lang["IS_TEXT_REVISED"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'left',
                "dataField":    'reasonDateExtended',
                "caption":      lang['REASON_DATE_EXTENDED'],
                "allowEditing": false,
                cellTemplate: (container, options) => {
                    viewMoreViewLessFeature(container, options, "reasonDateExtended", 20);
                }
            }];
        return columns;
    }

    getCaCodesGridColumns (lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'correctCode',
                "caption":   lang["CORRECTIVE_ACTION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'correctLongDesc',
                "caption":   lang["CORRECTIVE_ACTION_CODE_DESC"]
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToFracas',
                "caption":   lang["APPLIES_TO_FRACAS"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateUpperColumns (lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'taskPlanTemplateUpper.templateName',
                "caption":   lang["TASK_PLAN_TEMPLATES_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'taskPlanTemplateUpper.templateDesc',
                "caption":   lang["TASK_PLAN_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'taskPlanTemplateUpper.businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateLowerColumns (lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'correctCode',
                "caption":   lang["CORRECTIVE_ACTION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'correctLongDesc',
                "caption":   lang["CORRECTIVE_ACTION_CODE_DESC"]
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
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
}
