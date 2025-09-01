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

