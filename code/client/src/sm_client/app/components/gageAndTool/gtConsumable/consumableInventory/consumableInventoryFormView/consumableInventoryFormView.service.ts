// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GtLocationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GtInventorySaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtInventorySaveUpdateRequestDTO.model';
import { GtConsumablesListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtConsumablesListRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class ConsumableInventoryFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    listStockRoomLocation(params: GtLocationRequestDTO) {
        return this.angularDataService.listStockRoomLocationCM(params).pipe(
            map(response => response.body)
        );
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
            map(response => response.body)
        );
    }

    saveOrUpdateConsumableInventory(params : GtInventorySaveUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateConsumableInventory(params).pipe(
            map(response => response.body)
        );
    }

    getConsumableItemList(params : GtConsumablesListRequestDTO) {
        return this.angularDataService.getConsumableItemList(params);
    }
}

