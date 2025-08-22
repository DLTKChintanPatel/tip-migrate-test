// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {TrainingMethodUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/trainingMethodUpdateRequestDTO.model";
import {map} from "rxjs/operators";
import {SampleAdjustRequestDTO} from "src/sm_client/app/common/dataservice/dto/SampleAdjustRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class SampleAdjustService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

    deleteAdjustmentLevel(params: SampleAdjustRequestDTO) {
        return this.angularDataService.deleteSampleAdjustDetail(params).pipe(
            map(response => response.body)
        )
    }

}
