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
                "alignment": 'center',
                "dataField": 'shipmentNumber',
                "caption":   lang.SHIPMENT_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'shipmentQuantity',
                "caption":   lang.SHIPMENT_QTY,
            },
            {
                "alignment": 'center',
                "dataField": 'scheduleDate',
                "dataType":  'date',
                "caption":   lang.DATE_SCHEDULED,
            },
            {
                "alignment": 'center',
                "dataField": 'dateMrpNeeded',
                "dataType":  'date',
                "caption":   lang.DATE_MRP_NEEDED,
            },
            {
                "alignment": 'center',
                "dataField": 'dateOrigPromised',
                "dataType":  'date',
                "caption":   lang.DATE_ORIGINALLY_PROMISED,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            }
        ];

        return columns;
    }
}