// LINT_TAG BA9ED9B5BCA1EA2A9C80EFD2092826CD8B204D5ACAC0D35C73EC75F01C92B575
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { ConsumableTransactionRequestDTO } from 'src/sm_client/app/common/dataservice/dto/consumableTransactionRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class InTransactionService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    checkInConsumableTransaction(params: ConsumableTransactionRequestDTO) {
        return this.angularDataService.checkInConsumableTransaction(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'inTransactionGrid1',
                "alignment": 'center',
                "dataField": 'itemNumber',
                "caption":   lang["CONSUMABLE_ITEM"]
            },
            {
				"id":	'inTransactionGrid2',
                "alignment": 'center',
                "dataField": 'itemDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
				"id":	'inTransactionGrid3',
                "alignment": 'center',
                "dataField": 'transQty',
                "caption":   lang["TRANSACTION_QUANTITY"]
            }
        ];
        return columns;
    }
}