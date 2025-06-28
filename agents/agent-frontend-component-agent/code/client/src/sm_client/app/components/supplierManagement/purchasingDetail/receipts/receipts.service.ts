import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class ReceiptsService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getReceiptsGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'receiptsGrid1',
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER,
            },
            {
				"id":	'receiptsGrid2',
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE,
            },
            {
				"id":	'receiptsGrid3',
                "alignment": 'center',
                "dataField": 'receiverNumber',
                "caption":   lang.RECEIVE_NUMBER,
            },
            {
				"id":	'receiptsGrid4',
                "alignment": 'center',
                "dataField": 'dateReceived',
                "dataType":  'date',
                "caption":   lang.DATE_RECEIVED,
            },
            {
				"id":	'receiptsGrid5',
                "alignment": 'center',
                "dataField": 'transactionType',
                "caption":   lang.TRANSACTION_TYPE,
            },
            {
				"id":	'receiptsGrid6',
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT,
            },
            {
				"id":	'receiptsGrid7',
                "alignment": 'center',
                "dataField": 'poDistributionId',
                "caption":   lang.PO_DISTRIBUTION_ID,
            },
            {
				"id":	'receiptsGrid8',
                "alignment": 'center',
                "dataField": 'projectId',
                "caption":   lang.PROJECT_ID,
            },
            {
				"id":	'receiptsGrid9',
                "alignment": 'center',
                "dataField": 'taskId',
                "caption":   lang.TASK_ID,
            },
            {
				"id":	'receiptsGrid10',
                "alignment": 'center',
                "dataField": 'lotQty',
                "caption":   lang.LOT_QUANTITY,
            },
            {
				"id":	'receiptsGrid11',
                "alignment": 'center',
                "dataField": 'qtyOrdered',
                "caption":   lang.QUANTITY_ORDERED,
            },
            {
				"id":	'receiptsGrid12',
                "alignment": 'center',
                "dataField": 'qtyDelivered',
                "caption":   lang.QUANTITY_DELIVERED,
            },
            {
				"id":	'receiptsGrid13',
                "alignment": 'center',
                "dataField": 'qtyCancelled',
                "caption":   lang.QUANTITY_CANCELED,
            },
            {
				"id":	'receiptsGrid14',
                "alignment": 'center',
                "dataField": 'inspStatus',
                "caption":   lang.INSPECTION_STATUS,
            },
            {
				"id":	'receiptsGrid15',
                "alignment": 'center',
                "dataField": 'hostLastImportDate',
                "caption":   lang.HOST_LAST_IMPORT_DATE,
            },
            {
				"id":	'receiptsGrid16',
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang.HOST_ORGANIZATION,
            },
            {
				"id":	'receiptsGrid17',
                "alignment": 'center',
                "dataField": 'hostMrpType',
                "caption":   lang.HOST_MRP_TYPE,
            }
        ];
        return columns;
    }
}