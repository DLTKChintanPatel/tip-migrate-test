import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class GridViewService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getGridViewGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER,
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   lang.PO_LINE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNumber',
                "caption":   lang.RELEASE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'inspRequired',
                "caption":   lang.INSPECTION_REQUIRED,
            },
            {
                "alignment": 'center',
                "dataField": 'rStatus',
                "caption":   lang.RECORD_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'transactionStatus',
                "caption":   lang.TRANSACTION_STATUS,
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'altPartNumber',
                "caption":   lang.ALT_PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'partDescription',
                "caption":   lang.PART_DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'partFamily',
                "caption":   lang.PART_FAMILY,
            },
            {
                "alignment": 'center',
                "dataField": 'partCriticalityCode',
                "caption":   lang.PART_CRITICALITY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SUPPLIER_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'purchaseType',
                "caption":   lang.PURCHASE_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'contractHeader',
                "caption":   lang.CONTRACT_HEADER,
            },
            {
                "alignment": 'center',
                "dataField": 'contractLineItem',
                "caption":   lang.CONTRACT_LINE_ITEM,
            },
            {
                "alignment": 'center',
                "dataField": 'priorityRating',
                "caption":   lang.PRIORITY_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'poLineStatus',
                "caption":   lang.PO_LINE_STATUS,
            },
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang.PART_GROUP,
            },
            {
                "alignment": 'center',
                "dataField": 'commodityCode',
                "caption":   lang.COMMODITY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   lang.ROUTE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'dateProcessed',
                "dataType":  'date',
                "caption":   lang.DATE_PROCESSED,
            },
            {
                "alignment": 'center',
                "dataField": 'planningStatus',
                "caption":   lang.PLANNING_STATUS,
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY,
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED,
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartNumber',
                "caption":   lang.MFG_PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'supplierPartNumber',
                "caption":   lang.SUPPLIER_PART_NUMBER,
            }
        ];
        return columns;
    }
}