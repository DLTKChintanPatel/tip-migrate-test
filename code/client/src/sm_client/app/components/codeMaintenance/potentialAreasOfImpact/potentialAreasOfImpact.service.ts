// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {PotentialAreasOfImpactSaveUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/potentialAreasOfImpactSaveUpdateRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class PotentialAreasOfImpactService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  updateSaveRskPotentialAreasOfImpactRecord(params : PotentialAreasOfImpactSaveUpdateRequestDTO) {
    return this.angularDataService.updateSaveRskPotentialAreasOfImpactRecord(params)
        .pipe(map(response => response.body));
  }
}
