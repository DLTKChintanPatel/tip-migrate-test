import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { RskListComponent } from "./rskList.component";

@Injectable({
    providedIn: "root"
})
export class RskListService {
    constructor ( private angularDataService: AngularDataService) {

    }

    getSummaryPartListGridColumns (lang: Map<string, string>): TipGridColumn[] {
        return [
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "dataType":  'string',
                "caption":   lang['ALTERNATE']
            },
            {
                "alignment": 'center',
                "dataField": 'rskWhoResp',
                "dataType":  'string',
                "caption":   lang['ASSIGNED_TO']
            },
            {
                "alignment": 'center',
                "dataField": 'assignedToName',
                "dataType":  'string',
                "caption":   lang['ASSIGNED_TO_NAME']
            },
            {
                "alignment": 'center',
                "dataField": 'rskInspector',
                "dataType":  'string',
                "caption":   lang['AUTHOR']
            },
            {
                "alignment": 'center',
                "dataField": 'authorName',
                "dataType":  'string',
                "caption":   lang['AUTHOR_NAME']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang['BUSINESS_UNIT']
            },
            {
                "alignment": 'center',
                "dataField": 'rskBuyer',
                "dataType":  'string',
                "caption":   lang['BUYER']
            },
            {
                "alignment": 'center',
                "dataField": 'rskCommodity',
                "dataType":  'string',
                "caption":   lang['COMMODITY_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'rskContract',
                "dataType":  'string',
                "caption":   lang['CONTRACT']
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "dataType":  'string',
                "caption":   lang['CUSTOMER']
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "dataType":  'string',
                "caption":   lang['CUSTOMER_NAME']
            },
            {
                "alignment": 'center',
                "dataField": 'rskDateCreat',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang['DATE_CREATED']
            },
            {
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang['DATE_NEXT_ESCALATION_DUE']
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang['DATE_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'rskExtension',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang['DATE_EXTENDED']
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang['DATE_DUE']
            },
            {
                "alignment": 'center',
                "dataField": 'rskDrawNum',
                "dataType":  'string',
                "caption":   lang['DRAWING_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'rskDrawRev',
                "dataType":  'string',
                "caption":   lang['DRAWING_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'rskModelNumber',
                "dataType":  'string',
                "caption":   lang['END_USE_PART_MODEL_NUM']
            },
            {
                "alignment": 'center',
                "dataField": 'rskOwner',
                "dataType":  'string',
                "caption":   lang['RSK_OWNER']
            },
            {
                "alignment": 'center',
                "dataField": 'rsknumber',
                "dataType":  'string',
                "caption":   lang['RSK_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'rskRev',
                "dataType":  'number',
                "caption":   lang['RSK_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'rskStatus',
                "dataType":  'string',
                "caption":   lang['RSK_STATUS']
            },
            {
                "alignment": 'center',
                "dataField": 'rskType',
                "dataType":  'string',
                "caption":   lang['RSK_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "dataType":  'number',
                "caption":   lang['RSK_TYPE_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "dataType":  'string',
                "caption":   lang['LAST_ESCALATION_LOGINID']
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartNumber',
                "dataType":  'string',
                "caption":   lang['MFG_PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'rskMslLevel',
                "dataType":  'string',
                "caption":   lang['MOISTURE_SENSITIVITY']
            },
            {
                "alignment": 'center',
                "dataField": 'rskPartCriticality',
                "dataType":  'string',
                "caption":   lang['PART_CRITICALITY_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'partDescription',
                "dataType":  'string',
                "caption":   lang['PART_DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'rskPn',
                "dataType":  'string',
                "caption":   lang['PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'rskPnRev',
                "dataType":  'string',
                "caption":   lang['PART_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "dataType":  'string',
                "caption":   lang['PLANNER']
            },
            {
                "alignment": 'center',
                "dataField": 'rskLn',
                "dataType":  'number',
                "caption":   lang['PO_LINE_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'rskPo',
                "dataType":  'string',
                "caption":   lang['PO_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "dataType":  'number',
                "caption":   lang['PO_RELEASE_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'rskPriority',
                "dataType":  'string',
                "caption":   lang['PRIORITY_RATING']
            },
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "dataType":  'string',
                "caption":   lang['PRODUCT_GROUP']
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "dataType":  'string',
                "caption":   lang['PRODUCT_SUB_GROUP']
            },
            {
                "alignment": 'center',
                "dataField": 'rskProgramcode',
                "dataType":  'string',
                "caption":   lang['PROGRAM']
            },
            {
                "alignment": 'center',
                "dataField": 'rskProject',
                "dataType":  'string',
                "caption":   lang['PROJECT']
            },
            {
                "alignment": 'center',
                "dataField": 'rskProjectDesc',
                "dataType":  'string',
                "caption":   lang['PROJECT_DESC']
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "dataType":  'string',
                "caption":   lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'number',
                "caption":   lang['REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'salesOrderLineNumber',
                "dataType":  'string',
                "caption":   lang['SALES_ORDER_LINE_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'salesOrderNumber',
                "dataType":  'string',
                "caption":   lang['SALES_ORDER_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "dataType":  'string',
                "caption":   lang['SITE_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'rskSummary',
                "dataType":  'string',
                "caption":   lang['SUMMARY']
            },
            {
                "alignment": 'center',
                "dataField": 'rskSupplier',
                "dataType":  'string',
                "caption":   lang['SUPPLIER']
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "dataType":  'string',
                "caption":   lang['SUPPLIER_NAME']
            },
            {
                "alignment": 'center',
                "dataType":  'string',
                "dataField": 'rskSupPn',
                "caption":   lang['SUPPLIER_PART_NUMBER']
            },
        ];
    }

    getDetailedPartListGridColumns (lang: Map<string, string>, self: RskListComponent): TipGridColumn[] {
        return [
            {
                "alignment": 'center',
                "dataField": 'action',
                "dataType":  'string',
                "caption":   lang['ACTION']
            },
            {
                "alignment": 'center',
                "dataField": 'dateActionDue',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang['ACTION_DUE_DATE']
            },
            {
                "alignment": 'center',
                "dataField": 'taskAssignedTo',
                "dataType":  'string',
                "caption":   lang['ASSIGNED_TO']
            },
            {
                "alignment": 'center',
                "dataField": 'canumber',
                "dataType":  'string',
                "caption":   lang['CA_NUMBER']
            },
            {
                "alignment":          'center',
                "dataField":          'caRequired',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.caRequired == 'T' || data.caRequired == true) ? true : false;
                    return cellvalue;
                },
                "caption": lang['CA_REQUIRED']
            },
            {
                "alignment": 'center',
                "dataField": 'caStatus',
                "dataType":  'string',
                "caption":   lang['CA_STATUS']
            },
            {
                "alignment": 'center',
                "dataField": 'completedBy',
                "dataType":  'string',
                "caption":   lang['COMPLETED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  'datetime',
                "caption":   lang['DATE_COMPLETED']
            },
            {
                "alignment": 'center',
                "dataField": 'taskDateExtended',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang['DATE_EXTENDED']
            },
            {
                "alignment": 'center',
                "dataField": 'taskNextEscDate',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang['DATE_ITEM_ESCALATION_DUE']
            },
            {
                "alignment": 'center',
                "dataField": 'taskLastEscLoginid',
                "dataType":  'string',
                "caption":   lang['LAST_TASK_ESCALATION_ID']
            },
            {
                "alignment": 'center',
                "dataField": 'likelihood',
                "dataType":  'string',
                "caption":   lang['LIKELIHOOD']
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                "dataType":  'number',
                "caption":   lang['LINE_NO']
            },
            {
                "alignment": 'center',
                "dataField": 'taskOwner',
                "dataType":  'string',
                "caption":   lang['TASK_OWNER']
            },
            {
                "alignment": 'center',
                "dataField": 'ptAreasOfImp',
                "dataType":  'string',
                "caption":   lang['POTENTIAL_AREAS_OF_IMPACT']
            },
            {
                "alignment": 'center',
                "dataField": 'reEvalLikelihood',
                "dataType":  'string',
                "caption":   lang['RE_EVAL_LIKELIHOOD']
            },
            {
                "alignment":    'center',
                "dataField":    'reEvalRiskImpact',
                "dataType":     'string',
                "caption":      lang['RE_EVAL_RISK_IMPACT'],
                "cellTemplate": (container, options) => {
                    if (options.data.reEvalRiskRatio) {
                        $(container).css('background-color', self.getRiskRatioColor(options.data, options.data.reEvalRiskRatio));
                        $(container).append(options.data.reEvalRiskImpact);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'reEvalRiskRatio',
                "dataType":     'number',
                "caption":      lang['RE_EVAL_RISK_RATIO'],
                "cellTemplate": (container, options) => {
                    if (options.data.reEvalRiskRatio) {
                        $(container).css('background-color', self.getRiskRatioColor(options.data, options.data.reEvalRiskRatio));
                        $(container).append(options.data.reEvalRiskRatio);
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'risk',
                "dataType":  'string',
                "caption":   lang['RISK']
            },
            {
                "alignment":    'center',
                "dataField":    'riskImpact',
                "dataType":     'string',
                "caption":      lang['RISK_IMPACT'],
                "cellTemplate": (container, options) => {
                    if (options.data.riskRatio) {
                        $(container).css('background-color', self.getRiskRatioColor(options.data, options.data.riskRatio));
                        $(container).append(options.data.riskImpact);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'riskRatio',
                "dataType":     'number',
                "caption":      lang['RISK_RATIO'],
                "cellTemplate": (container, options) => {
                    if (options.data.riskRatio) {
                        $(container).css('background-color', self.getRiskRatioColor(options.data, options.data.riskRatio));
                        $(container).append(options.data.riskRatio);
                    }
                }
            },
            {
                "alignment": 'center',
                "dataType":  'string',
                "dataField": 'severity',
                "caption":   lang['SEVERITY']
            },
        ];
    }

    getListGridColumns (lang: Map<string, string>, self: RskListComponent) {
        let columns = this.getSummaryPartListGridColumns(lang);
        let detailedColumns = this.getDetailedPartListGridColumns(lang, self);
        return columns.concat(detailedColumns);
    }

    queryRskList(params: QueryRequestDTO) {
        return this.angularDataService.queryRskList(params).pipe(map(response => response.body));
    }
}