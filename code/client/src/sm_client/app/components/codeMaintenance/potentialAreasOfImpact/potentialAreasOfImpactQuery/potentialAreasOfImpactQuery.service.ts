'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { PotentialAreasOfImpactRequestDTO } from "src/sm_client/app/common/dataservice/dto/potentialAreasOfImpactRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class PotentialAreasOfImpactQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getPotentialAreasOfImpactList(params: PotentialAreasOfImpactRequestDTO) {
    return this.angularDataService.getPotentialAreasOfImpactList(params);
  }
}
