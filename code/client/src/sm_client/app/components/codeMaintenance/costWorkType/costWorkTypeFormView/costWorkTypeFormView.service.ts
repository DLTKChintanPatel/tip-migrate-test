'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { CostWorkTypeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/costWorkTypeUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class CostWorkTypeFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    updateSaveCostWorkType(params : CostWorkTypeUpdateRequestDTO) {
        return this.angularDataService.updateSaveCostWorkType(params).pipe(
          map(response => response.body)
        );
    }
}

