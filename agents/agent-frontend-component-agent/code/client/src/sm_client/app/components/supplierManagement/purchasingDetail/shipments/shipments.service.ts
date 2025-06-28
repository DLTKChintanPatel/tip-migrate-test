import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class ShipmentsService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getShipmentsGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'shipmentsGrid1',
                "alignment": 'center',
                "dataField": 'shipmentNumber',
                "caption":   lang.SHIPMENT_NUMBER,
            },
            {
				"id":	'shipmentsGrid2',
                "alignment": 'center',
                "dataField": 'shipmentQuantity',
                "caption":   lang.SHIPMENT_QTY,
            },
            {
				"id":	'shipmentsGrid3',
                "alignment": 'center',
                "dataField": 'scheduleDate',
                "dataType":  'date',
                "caption":   lang.DATE_SCHEDULED,
            },
            {
				"id":	'shipmentsGrid4',
                "alignment": 'center',
                "dataField": 'dateMrpNeeded',
                "dataType":  'date',
                "caption":   lang.DATE_MRP_NEEDED,
            },
            {
				"id":	'shipmentsGrid5',
                "alignment": 'center',
                "dataField": 'dateOrigPromised',
                "dataType":  'date',
                "caption":   lang.DATE_ORIGINALLY_PROMISED,
            },
            {
				"id":	'shipmentsGrid6',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            }
        ];

        return columns;
    }
}