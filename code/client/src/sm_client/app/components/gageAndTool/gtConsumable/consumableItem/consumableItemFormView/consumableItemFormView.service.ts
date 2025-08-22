// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GtConsumablesSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtConsumablesSaveUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class ConsumableItemFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    listAssetCategory(params) {
        return this.angularDataService.listAssetCategory(params).pipe(
          map(response => response.body)
        );
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
            map(response => response.body)
        );
    }

    saveOrUpdateConsumableItem(params : GtConsumablesSaveUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateConsumableItem(params).pipe(
            map(response => response.body)
        );
    }
}

