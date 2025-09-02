'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {PotentialAreasOfImpactSaveUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/potentialAreasOfImpactSaveUpdateRequestDTO.model";
import {map} from "rxjs/operators";

@Injectable({
    providedIn: 'root',
})
  
export class PotentialAreasOfImpactFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveRskPotentialAreasOfImpactRecord(params : PotentialAreasOfImpactSaveUpdateRequestDTO) {
        return this.angularDataService.updateSaveRskPotentialAreasOfImpactRecord(params);
            .pipe(map(response => response.body));
    }
}

