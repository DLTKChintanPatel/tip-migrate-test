import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class CmListService {
    constructor ( private angularDataService: AngularDataService) {
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        return [
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "dataType":  'string',
                "caption":   lang["ALTERNATE"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmWhoResp',
                "dataType":  'string',
                "caption":   lang["ASSIGNED_TO"]
            },
            {
                "alignment": 'center',
                "dataField": 'assignedToName',
                "dataType":  'string',
                "caption":   lang["ASSIGNED_TO_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmInspector',
                "dataType":  'string',
                "caption":   lang["AUTHOR"]
            },
            {
                "alignment": 'center',
                "dataField": 'authorName',
                "dataType":  'string',
                "caption":   lang["AUTHOR_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmBuyer',
                "dataType":  'string',
                "caption":   lang["BUYER"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmCommodity',
                "dataType":  'string',
                "caption":   lang["COMMODITY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmContract',
                "dataType":  'string',
                "caption":   lang["CONTRACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "dataType":  'string',
                "caption":   lang["CUSTOMER"]
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "dataType":  'string',
                "caption":   lang["CUSTOMER_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmDateCreat',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_CREATED"]
            },
            {
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_NEXT_ESCALATION_DUE"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_REVISED"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmDrawNum',
                "dataType":  'string',
                "caption":   lang["DRAWING_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmDrawRev',
                "dataType":  'string',
                "caption":   lang["DRAWING_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmModelNumber',
                "dataType":  'string',
                "caption":   lang["END_USE_PART_MODEL_NUM"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmnumber',
                "dataType":  'string',
                "caption":   lang["CM_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmRev',
                "dataType":  'number',
                "caption":   lang["CM_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmStatus',
                "dataType":  'string',
                "caption":   lang["CM_STATUS"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmType',
                "dataType":  'string',
                "caption":   lang["CM_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "dataType":  'number',
                "caption":   lang["CM_TYPE_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "dataType":  'string',
                "caption":   lang["LAST_ESCALATION_LOGINID"]
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartNumber',
                "dataType":  'string',
                "caption":   lang["MFG_PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'refDocModuleCode',
                "dataType":  'string',
                "caption":   lang["MODULE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmMslLevel',
                "dataType":  'string',
                "caption":   lang["MOISTURE_SENSITIVITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmPartCriticality',
                "dataType":  'string',
                "caption":   lang["PART_CRITICALITY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'partDescription',
                "dataType":  'string',
                "caption":   lang["PART_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmPn',
                "dataType":  'string',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmPnRev',
                "dataType":  'string',
                "caption":   lang["PART_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "dataType":  'string',
                "caption":   lang["PLANNER"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmLn',
                "dataType":  'number',
                "caption":   lang["PO_LINE_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmPo',
                "dataType":  'string',
                "caption":   lang["PO_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "dataType":  'number',
                "caption":   lang["PO_RELEASE_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmPriority',
                "dataType":  'string',
                "caption":   lang["PRIORITY_RATING"]
            },
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "dataType":  'string',
                "caption":   lang["PRODUCT_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "dataType":  'string',
                "caption":   lang["PRODUCT_SUB_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmProgramcode',
                "dataType":  'string',
                "caption":   lang["PROGRAM"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmProject',
                "dataType":  'string',
                "caption":   lang["PROJECT"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmProjectDesc',
                "dataType":  'string',
                "caption":   lang["PROJECT_DESC"]
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "dataType":  'string',
                "caption":   lang["REVISED_BY"]
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'number',
                "caption":   lang["REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'salesOrderLineNumber',
                "dataType":  'string',
                "caption":   lang["SALES_ORDER_LINE_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'salesOrderNumber',
                "dataType":  'string',
                "caption":   lang["SALES_ORDER_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'refDocSequence',
                "dataType":  'number',
                "caption":   lang["SEQUENCE"]
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "dataType":  'string',
                "caption":   lang["SITE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmSupplier',
                "dataType":  'string',
                "caption":   lang["SUPPLIER"]
            },
            {
                "alignment": 'center',
                "dataType":  'string',
                "dataField": 'cmSupPn',
                "caption":   lang["SUPPLIER_PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmSummary',
                "dataType":  'string',
                "caption":   lang["SUMMARY"]
            },
        ];
    }

    queryCmList(params: QueryRequestDTO) {
        return this.angularDataService.queryCmList(params).pipe(map(result => result.body));
    }

}