'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {SampleAdjustRequestDTO} from "src/sm_client/app/common/dataservice/dto/sampleAdjustRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class SampleAdjustQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

    queryAdjustmentLevel(params: SampleAdjustRequestDTO) {
        return this.angularDataService.getSampleAdjustList(params).pipe(
            map(response => response.body)
        )
    }

}
