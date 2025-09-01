'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GtFedSupplyClassRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtFedSupplyClassRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class FederalSupplyClassificationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }
  listFederalSupplyClassification(params: GtFedSupplyClassRequestDTO) {
    return this.angularDataService.listFederalSupplyClassification(params).pipe(
      map(response => response.body)
    );
  }
}
