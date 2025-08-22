// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GtFedSupplyClassRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtFedSupplyClassRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class FederalSupplyClassificationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateFederalSupplyClassification(params : GtFedSupplyClassRequestDTO) {
        return this.angularDataService.saveUpdateFederalSupplyClassification(params).pipe(
          map(response => response.body)
        );
    }
}

