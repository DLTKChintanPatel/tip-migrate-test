// LINT_TAG 94811C5C2F89B8D746325329655D5231CAB5BC4C8422DF1ABC4B33FD245A051D
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { ConsumableTransactionRequestDTO } from 'src/sm_client/app/common/dataservice/dto/consumableTransactionRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { WorkOrderRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class OutTransactionService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    getWorkOrder(params: WorkOrderRequestDTO) {
        return this.angularDataService.getWorkOrder(params).pipe(
            map(response => response.body)
        );
    }
    
    getCurrentDBTime() {
        return this.angularDataService.getCurrentDBTime();
    }

    checkOutConsumableTransaction(params: ConsumableTransactionRequestDTO) {
        return this.angularDataService.checkOutConsumableTransaction(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'outTransactionGrid1',
                "alignment": 'center',
                "dataField": 'itemNumber',
                "caption":   lang["CONSUMABLE_ITEM"]
            },
            {
				"id":	'outTransactionGrid2',
                "alignment": 'center',
                "dataField": 'itemDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
				"id":	'outTransactionGrid3',
                "alignment": 'center',
                "dataField": 'transQty',
                "caption":   lang["TRANSACTION_QUANTITY"]
            },
            {
				"id":	'outTransactionGrid4',
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   lang["STOCK_ROOM"]
            },
            {
				"id":	'outTransactionGrid5',
                "alignment": 'center',
                "dataField": 'unitOfMeasure',
                "caption":   lang["UNIT_OF_MEASURE"]
            },
            {
				"id":	'outTransactionGrid6',
                "alignment": 'center',
                "dataField": 'qtyOnHand',
                "caption":   lang["QUANTITY_ON_HAND"]
            }
        ];
        return columns;
    }
}
