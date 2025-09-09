import { Injectable } from "@angular/core";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class ApqListService {
    constructor ( ) {
    }

    getListGridColumns ( lang): TipGridColumn[] {
        return [
            {
                "alignment": 'center',
                "dataField": 'apqnumber',
                "dataType":  'string',
                "caption":   lang.APQ_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'apqStatus',
                "dataType":  'string',
                "caption":   lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'apqSummary',
                "dataType":  'string',
                "caption":   lang.SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'apqDateCreat',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang.DATE_CREATED
            },
            {
                "alignment": 'center',
                "dataField": 'apqInspector',
                "dataType":  'string',
                "caption":   lang.AUTHOR
            },
            {
                "alignment": 'center',
                "dataField": 'authorName',
                "dataType":  'string',
                "caption":   lang.AUTHOR_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'apqWhoResp',
                "dataType":  'string',
                "caption":   lang.ASSIGNED_TO
            },
            {
                "alignment": 'center',
                "dataField": 'assignedToName',
                "dataType":  'string',
                "caption":   lang.ASSIGNED_TO_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'apqPn',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDescription',
                "dataType":  'string',
                "caption":   lang.PART_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'apqPnRev',
                "dataType":  'string',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'apqModelNumber',
                "dataType":  'string',
                "caption":   lang.END_USE_PART_MODEL_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "dataType":  'string',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'salesOrderNumber',
                "dataType":  'string',
                "caption":   lang.SALES_ORDER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'salesOrderLineNumber',
                "dataType":  'string',
                "caption":   lang.SALES_ORDER_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'apqSupplier',
                "dataType":  'string',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "dataType":  'string',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "dataType":  'string',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataType":  'string',
                "dataField": 'apqSupPn',
                "caption":   lang.SUPPLIER_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'apqPo',
                "dataType":  'string',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'apqLn',
                "dataType":  'number',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "dataType":  'number',
                "caption":   lang.RELEASE_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'apqDrawNum',
                "dataType":  'string',
                "caption":   lang.DRAWING_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'apqDrawRev',
                "dataType":  'string',
                "caption":   lang.DRAWING_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'apqContract',
                "dataType":  'string',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'apqProject',
                "dataType":  'string',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'apqProjectDesc',
                "dataType":  'string',
                "caption":   lang.PROJECT_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'apqPriority',
                "dataType":  'string',
                "caption":   lang.PRIORITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'apqProgramcode',
                "dataType":  'string',
                "caption":   lang.PROGRAM
            },
            {
                "alignment": 'center',
                "dataField": 'apqPartCriticality',
                "dataType":  'string',
                "caption":   lang.PART_CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "dataType":  'string',
                "caption":   lang.PRODUCT_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "dataType":  'string',
                "caption":   lang.PRODUCT_SUB_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartNumber',
                "dataType":  'string',
                "caption":   lang.MFG_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "dataType":  'string',
                "caption":   lang.PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'apqBuyer',
                "dataType":  'string',
                "caption":   lang.BUYER
            },
            {
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang.DATE_NEXT_ESCALATION_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "dataType":  'string',
                "caption":   lang.LAST_ESCALATION_LOGINID
            },
            {
                "alignment": 'center',
                "dataField": 'apqRev',
                "dataType":  'number',
                "caption":   lang.APQ_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'apqType',
                "dataType":  'string',
                "caption":   lang.APQ_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "dataType":  'number',
                "caption":   lang.APQ_TYPE_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'number',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "dataType":  'string',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "dataType":  'date',
                "caption":   lang.DATE_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'apqExtension',
                "dataType":  'date',
                "caption":   lang.DATE_EXTENDED
            },
            {
                "alignment":    'center',
                "dataField":    'scheduleStatus',
                "dataType":     'string',
                "caption":      lang.SCHEDULE_STATUS,
                "cellTemplate": function ( container, options ) {
                    let cellElement = $(container);
                    cellElement[0].innerText = options.data.scheduleStatus;
                    if (options.data.scheduleStatus == 'Yellow') {
                        cellElement.addClass('tip-yellow-background');
                    } else if (options.data.scheduleStatus == 'Red') {
                        cellElement.addClass('tip-red-background');
                    } else if (options.data.scheduleStatus == 'Suspended') {
                        cellElement.addClass('tip-orange-background');
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "dataType":  'string',
                "caption":   lang.CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'owner',
                "dataType":  'string',
                "caption":   lang.OWNER
            },
            {
                "alignment": 'center',
                "dataField": 'riskAssessmentLevel',
                "dataType":  'string',
                "caption":   lang.RISK_ASSESSMENT_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'riskCompletedBy',
                "dataType":  'string',
                "caption":   lang.RISK_ASSESSMENT_COMPLETED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateRiskCompleted',
                "dataType":  'date',
                "caption":   lang.RISK_ASSESSMENT_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'apqDocumentCompleted',
                "dataType":  'date',
                "caption":   lang.APQP_DOCUMENT_COMPLETE
            }
        ];
    }

    getTaskPlanColumns (lang) {
        return [
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   lang.TASK + " - " + lang.TASK_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'taskDesc',
                "caption":   lang.TASK + " - " + lang.TASK_CODE_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'isHeader',
                "caption":   lang.TASK + " - " + lang.HEADER,
                "dataType":  'boolean'
            },
            {
                "alignment": 'center',
                "dataField": 'percentComplete',
                "caption":   lang.TASK + " - " + lang.PERCENT_COMPLETE,
                "dataType":  "number"
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                "caption":   lang.TASK + " - " + lang.TASK_SEQUENCE
            },
            {
                "alignment": 'center',
                "dataField": 'taskPlanRiskAssessmentLevel',
                "caption":   lang.TASK + " - " + lang.RISK_ASSESSMENT_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'assignTo',
                "caption":   lang.TASK + " - " + lang.ASSIGNED_TO
            },
            {
                "alignment": 'center',
                "dataField": 'scheduledStartDate',
                "caption":   lang.TASK + " - " + lang.SCHEDULED_START_DATE,
                "dataType":  "date"
            },
            {
                "alignment": 'center',
                "dataField": 'daysRequired',
                "caption":   lang.TASK + " - " + lang.DAYS_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'dateActionDue',
                "caption":   lang.TASK + " - " + lang.DATE_ACTION_DUE,
                "dataType":  "date"
            },
            {
                "alignment": 'center',
                "dataField": 'dateExtended',
                "caption":   lang.TASK + " - " + lang.DATE_EXTENDED,
                "dataType":  "date"
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "caption":   lang.TASK + " - " + lang.DATE_COMPLETED,
                "dataType":  "date"
            },
            {
                "alignment": 'center',
                "dataField": 'completedBy',
                "caption":   lang.TASK + " - " + lang.COMPLETED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'taskPlanNextEscDate',
                "caption":   lang.TASK + " - " + lang.NEXT_ESC_DATE,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'taskPlanLastEscLoginid',
                "caption":   lang.TASK + " - " + lang.LAST_ESC_LOGINID
            },
            {
                "alignment": 'center',
                "dataField": 'extendedBy',
                "caption":   lang.TASK + " - " + lang.EXTENDED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'taskPlanRevision',
                "caption":   lang.TASK + " - " + lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'taskPlanDateModified',
                "caption":   lang.TASK + " - " + lang.DATE_REVISED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'taskPlanWhoModified',
                "caption":   lang.TASK + " - " + lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'isTaskPlanTextRevised',
                "caption":   lang.TASK + " - " + lang.IS_TEXT_REVISED,
                "dataType":  'boolean'
            },
            {
                "alignment":    "center",
                "dataField":    'taskPlanScheduleStatus',
                "caption":      lang.TASK + " - " + lang.SCHEDULE_STATUS,
                "cellTemplate": function ( container, options ) {
                    if (container && container[0]) {
                        container[0].innerText = options.data.taskPlanScheduleStatus;
                    }
                    if (options.data.taskPlanScheduleStatus == 'Pending') {
                        container.addClass('tip-yellow-background');
                    } else if (isNullOrEmpty(options.data.dateCompleted)
                        && options.data.taskPlanScheduleStatus == 'Late') {
                        container.addClass('tip-red-background');
                    }
                }
            }
        ];
    }
}
