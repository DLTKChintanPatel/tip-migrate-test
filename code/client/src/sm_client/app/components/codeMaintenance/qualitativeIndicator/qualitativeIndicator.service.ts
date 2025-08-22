// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {CodeUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/codeUpdateRequestDTO.model";
import {map} from "rxjs/operators";

@Injectable({
  providedIn: 'root',
})

export class QualitativeIndicatorService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  reactivateQICCode(params: CodeUpdateRequestDTO) {
    return this.angularDataService.reactivateQICCode(params)
        .pipe(map(response => response.body));
  }

  deleteQICCodes(params: CodeUpdateRequestDTO) {
    return this.angularDataService.deleteQICCodes(params)
        .pipe(map(response => response.body));
  }
}
