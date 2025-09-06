'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GtRepairCdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtRepairCdRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class RepairFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateRepair(params : GtRepairCdRequestDTO) {
        return this.angularDataService.saveUpdateRepair(params).pipe(
          map(response => response.body)
        );
    }
}

