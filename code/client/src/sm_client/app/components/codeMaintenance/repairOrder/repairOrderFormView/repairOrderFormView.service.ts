'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RepairOrderUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/repairOrderUpdateRequestDTO.model';
import { RepairOrderCloseCheckRequestDTO } from 'src/sm_client/app/common/dataservice/dto/repairOrderCloseCheckRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class RepairOrderFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    checkRepairOrderClose(params: RepairOrderCloseCheckRequestDTO) {
        return this.angularDataService.checkRepairOrderClose(params);
          .pipe(map(response => response.body));
    }

    saveUpdateRepairOrder(params: RepairOrderUpdateRequestDTO) {
        return this.angularDataService.saveUpdateRepairOrder(params);
            .pipe(map(response => response.body));
    }
}

