// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { TCMInventoryStatusDTO } from 'src/sm_client/app/common/dataservice/dto/tcmInventoryStatusDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class InventoryStatusFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    createInventoryStatus(params : TCMInventoryStatusDTO) {
        return this.angularDataService.createInventoryStatus(params).pipe(
          map(response => response.body)
        );
    }

    updateInventoryStatus(params : TCMInventoryStatusDTO) {
        return this.angularDataService.updateInventoryStatus(params).pipe(
          map(response => response.body)
        );
    }
}

