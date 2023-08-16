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
				"id":	'gridViewGrid1',
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER,
            },
            {
				"id":	'gridViewGrid2',
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE,
            },
            {
				"id":	'gridViewGrid3',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
            {
				"id":	'gridViewGrid4',
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER,
            },
            {
				"id":	'gridViewGrid5',
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   lang.PO_LINE_NUMBER,
            },
            {
				"id":	'gridViewGrid6',
                "alignment": 'center',
                "dataField": 'releaseNumber',
                "caption":   lang.RELEASE_NUMBER,
            },
            {
				"id":	'gridViewGrid7',
                "alignment": 'center',
                "dataField": 'inspRequired',
                "caption":   lang.INSPECTION_REQUIRED,
            },
            {
				"id":	'gridViewGrid8',
                "alignment": 'center',
                "dataField": 'rStatus',
                "caption":   lang.RECORD_STATUS
            },
            {
				"id":	'gridViewGrid9',
                "alignment": 'center',
                "dataField": 'transactionStatus',
                "caption":   lang.TRANSACTION_STATUS,
            },
            {
				"id":	'gridViewGrid10',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
            },
            {
				"id":	'gridViewGrid11',
                "alignment": 'center',
                "dataField": 'altPartNumber',
                "caption":   lang.ALT_PART_NUMBER,
            },
            {
				"id":	'gridViewGrid12',
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION,
            },
            {
				"id":	'gridViewGrid13',
                "alignment": 'center',
                "dataField": 'partDescription',
                "caption":   lang.PART_DESCRIPTION,
            },
            {
				"id":	'gridViewGrid14',
                "alignment": 'center',
                "dataField": 'partFamily',
                "caption":   lang.PART_FAMILY,
            },
            {
				"id":	'gridViewGrid15',
                "alignment": 'center',
                "dataField": 'partCriticalityCode',
                "caption":   lang.PART_CRITICALITY_CODE,
            },
            {
				"id":	'gridViewGrid16',
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SUPPLIER_NAME,
            },
            {
				"id":	'gridViewGrid17',
                "alignment": 'center',
                "dataField": 'purchaseType',
                "caption":   lang.PURCHASE_TYPE,
            },
            {
				"id":	'gridViewGrid18',
                "alignment": 'center',
                "dataField": 'contractHeader',
                "caption":   lang.CONTRACT_HEADER,
            },
            {
				"id":	'gridViewGrid19',
                "alignment": 'center',
                "dataField": 'contractLineItem',
                "caption":   lang.CONTRACT_LINE_ITEM,
            },
            {
				"id":	'gridViewGrid20',
                "alignment": 'center',
                "dataField": 'priorityRating',
                "caption":   lang.PRIORITY_RATING,
            },
            {
				"id":	'gridViewGrid21',
                "alignment": 'center',
                "dataField": 'poLineStatus',
                "caption":   lang.PO_LINE_STATUS,
            },
            {
				"id":	'gridViewGrid22',
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang.PART_GROUP,
            },
            {
				"id":	'gridViewGrid23',
                "alignment": 'center',
                "dataField": 'commodityCode',
                "caption":   lang.COMMODITY_CODE,
            },
            {
				"id":	'gridViewGrid24',
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   lang.ROUTE_CODE,
            },
            {
				"id":	'gridViewGrid25',
                "alignment": 'center',
                "dataField": 'dateProcessed',
                "dataType":  'date',
                "caption":   lang.DATE_PROCESSED,
            },
            {
				"id":	'gridViewGrid26',
                "alignment": 'center',
                "dataField": 'planningStatus',
                "caption":   lang.PLANNING_STATUS,
            },
            {
				"id":	'gridViewGrid27',
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION,
            },
            {
				"id":	'gridViewGrid28',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY,
            },
            {
				"id":	'gridViewGrid29',
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED,
            },
            {
				"id":	'gridViewGrid30',
                "alignment": 'center',
                "dataField": 'mfgPartNumber',
                "caption":   lang.MFG_PART_NUMBER,
            },
            {
				"id":	'gridViewGrid31',
                "alignment": 'center',
                "dataField": 'supplierPartNumber',
                "caption":   lang.SUPPLIER_PART_NUMBER,
            }
        ];
        return columns;
    }
}