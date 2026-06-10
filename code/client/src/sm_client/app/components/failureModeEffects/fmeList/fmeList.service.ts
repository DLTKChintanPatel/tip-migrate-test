import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { map } from "rxjs/operators";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class FmeListService {
    constructor(private angularDataService: AngularDataService) {}

    queryFmeList(params: QueryRequestDTO) {
        return this.angularDataService.queryFmeList(params).pipe(
            map(res => res.body)
        );
    }
    
    getSummaryPartListGridColumns(lang, self): TipGridColumn[] {
        return [
            {
                "alignment": 'center',
                "dataField": 'fmenumber',
                "dataType":  'string',
                "caption":   lang.FME_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'fmeStatus',
                "dataType":  'string',
                "caption":   lang.FME_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'fmeSummary',
                "dataType":  'string',
                "caption":   lang.SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'fmeDateCreat',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang.DATE_CREATED
            },
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "dataType":  'string',
                "caption":   lang.ALTERNATE
            },
            {
                "alignment": 'center',
                "dataField": 'fmeWhoResp',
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
                "dataField": 'fmeInspector',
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
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'fmeBuyer',
                "dataType":  'string',
                "caption":   lang.BUYER
            },
            {
                "alignment": 'center',
                "dataField": 'fmeCommodity',
                "dataType":  'string',
                "caption":   lang.COMMODITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'fmeContract',
                "dataType":  'string',
                "caption":   lang.CONTRACT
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
                "dataField": 'nextEscDate',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang.DATE_NEXT_ESCALATION_DUE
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
                "dataField": 'fmeDrawNum',
                "dataType":  'string',
                "caption":   lang.DRAWING_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'fmeDrawRev',
                "dataType":  'string',
                "caption":   lang.DRAWING_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'fmeModelNumber',
                "dataType":  'string',
                "caption":   lang.END_USE_PART_MODEL_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'fmeRev',
                "dataType":  'number',
                "caption":   lang.FME_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'fmeType',
                "dataType":  'string',
                "caption":   lang.FME_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'fmeStyle',
                "dataType":  'string',
                "caption":   lang.FME_STYLE
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "dataType":  'number',
                "caption":   lang.FME_TYPE_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "dataType":  'string',
                "caption":   lang.LAST_ESCALATION_LOGINID
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartNumber',
                "dataType":  'string',
                "caption":   lang.MFG_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'fmeMslLevel',
                "dataType":  'string',
                "caption":   lang.MOISTURE_SENSITIVITY
            },
            {
                "alignment": 'center',
                "dataField": 'fmePartCriticality',
                "dataType":  'string',
                "caption":   lang.PART_CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partDescription',
                "dataType":  'string',
                "caption":   lang.PART_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'fmePn',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'fmePnRev',
                "dataType":  'string',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "dataType":  'string',
                "caption":   lang.PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'fmeLn',
                "dataType":  'number',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'fmePo',
                "dataType":  'string',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "dataType":  'number',
                "caption":   lang.PO_RELEASE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'fmePriority',
                "dataType":  'string',
                "caption":   lang.PRIORITY_RATING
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
                "dataField": 'fmeProgramcode',
                "dataType":  'string',
                "caption":   lang.PROGRAM
            },
            {
                "alignment": 'center',
                "dataField": 'fmeProject',
                "dataType":  'string',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'fmeProjectDesc',
                "dataType":  'string',
                "caption":   lang.PROJECT_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "dataType":  'string',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'number',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'salesOrderLineNumber',
                "dataType":  'string',
                "caption":   lang.SALES_ORDER_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'salesOrderNumber',
                "dataType":  'string',
                "caption":   lang.SALES_ORDER_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'scheduleStatus',
                "dataType":     'string',
                "caption":      lang.SCHEDULE_STATUS,
                "cellTemplate": (container, options) => {
                    if (options.data.scheduleStatus) {
                        $(container).addClass(self.setBackgroundColorForScheduleStatus(options.data.scheduleStatus));
                        $(container).append(options.data.scheduleStatus);
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "dataType":  'string',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'fmeSupplier',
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
                "dataType":  'string',
                "dataField": 'fmeSupPn',
                "caption":   lang.SUPPLIER_PART_NUMBER
            }];
    }

    getDetailedPartListGridColumns(lang, self): TipGridColumn[] {
        return [
            {
                "alignment": 'center',
                "dataField": 'action',
                "dataType":  'string',
                "caption":   lang.ACTION
            },
            {
                "alignment": 'center',
                "dataField": 'dateActionDue',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang.ACTION_DUE_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'taskAssignedTo',
                "dataType":  'string',
                "caption":   lang.ASSIGNED_TO
            },
            {
                "alignment": 'center',
                "dataField": 'canumber',
                "dataType":  'string',
                "caption":   lang.CA_NUMBER
            },
            {
                "alignment":          'center',
                "dataField":          'caRequired',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.caRequired == 'T' || data.caRequired == true) ? true : false;
                    return cellvalue;
                },
                "caption": lang.CA_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'causes',
                "dataType":  'string',
                "caption":   lang.CAUSES
            },
            {
                "alignment": 'center',
                "dataField": 'klass',
                "dataType":  'string',
                "caption":   lang.KLASS
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang.DATE_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'taskDateExtended',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang.DATE_EXTENDED
            },
            {
                "alignment": 'center',
                "dataField": 'taskNextEscDate',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang.DATE_ITEM_ESCALATION_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'detection',
                "dataType":  'number',
                "caption":   lang.DETECTION
            },
            {
                "alignment": 'center',
                "dataField": 'detectionControl',
                "dataType":  'string',
                "caption":   lang.DETECTION_CONTROL
            },
            {
                "alignment": 'center',
                "dataField": 'effects',
                "dataType":  'string',
                "caption":   lang.EFFECTS
            },
            {
                "alignment": 'center',
                "dataField": 'failureMode',
                "dataType":  'string',
                "caption":   lang.FAILURE_MODE
            },
            {
                "alignment": 'center',
                "dataField": 'functions',
                "dataType":  'string',
                "caption":   lang.FUNCTIONS
            },
            {
                "alignment": 'center',
                "dataField": 'item',
                "dataType":  'string',
                "caption":   lang.ITEM
            },
            {
                "alignment": 'center',
                "dataField": 'taskLastEscLoginid',
                "dataType":  'string',
                "caption":   lang.LAST_TASK_ESCALATION_ID
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                "dataType":  'number',
                "caption":   lang.LINE_NO
            },
            {
                "alignment": 'center',
                "dataField": 'operation',
                "dataType":  'string',
                "caption":   lang.OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'step',
                "dataType":  'string',
                "caption":   lang.STEP
            },
            {
                "alignment": 'center',
                "dataField": 'occurrence',
                "dataType":  'number',
                "caption":   lang.OCCURRENCE
            },
            {
                "alignment":    'center',
                "dataField":    'rpn',
                "dataType":     'number',
                "caption":      lang.ORIGINAL_RPN,
                "cellTemplate": (container, options) => {
                    if (options.data.rpn) {
                        $(container).css('background-color', self.getRpnColor(options.data, options.data.rpn));
                        $(container).append(options.data.rpn);
                    }
                }
            },
            {
                "alignment": 'center',
                "dataType":  'string',
                "dataField": 'preventionControl',
                "caption":   lang.PREVENTION_CONTROL
            },
            {
                "alignment": 'center',
                "dataField": 'reEvalDetection',
                "dataType":  'number',
                "caption":   lang.RE_EVAL_DETECTION
            },
            {
                "alignment": 'center',
                "dataField": 'reEvalOccurrence',
                "dataType":  'number',
                "caption":   lang.RE_EVAL_OCCURRENCE
            },
            {
                "alignment":    'center',
                "dataField":    'reEvalRpn',
                "dataType":     'number',
                "caption":      lang.RE_EVAL_PRN,
                "cellTemplate": (container, options) => {
                    if (options.data.reEvalRpn) {
                        $(container).css('background-color', self.getRpnColor(options.data, options.data.reEvalRpn));
                        $(container).append(options.data.reEvalRpn);
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'reEvalSeverity',
                "dataType":  'number',
                "caption":   lang.RE_EVAL_SEVERITY
            },
            {
                "alignment": 'center',
                "dataField": 'requirements',
                "dataType":  'string',
                "caption":   lang.REQUIREMENTS
            },
            {
                "alignment": 'center',
                "dataField": 'severity',
                "dataType":  'number',
                "caption":   lang.SEVERITY
            }
        ];
    }

    getListGridColumns(lang, self): TipGridColumn[] {
        let columns: TipGridColumn[] = this.getSummaryPartListGridColumns(lang, self);
        let detailedColumns: TipGridColumn[] = this.getDetailedPartListGridColumns(lang, self);
        return columns.concat(detailedColumns);
    }
}