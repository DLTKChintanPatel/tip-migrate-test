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
    return this.angularDataService.updateSaveRskPotentialAreasOfImpactRecord(params);
        .pipe(map(response => response.body));
  }
}
