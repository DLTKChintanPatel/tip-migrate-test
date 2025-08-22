// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {BaseRequestDTO} from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class CaReportsService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

    getCaTypesForReport(params: BaseRequestDTO) {
        return this.angularDataService.getCaTypesForReport(params).pipe(
            map(response => response.body)
        );
    }

}
