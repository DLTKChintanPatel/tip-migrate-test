// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { GtCommToCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/GtCommToCritRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from "rxjs/operators";

@Injectable({
  providedIn: 'root',
})

export class ProcedureToCommonRelationService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getCommToCritData(params: GtCommToCritRequestDTO) {
    return this.angularDataService.getCommonRelationList(params).pipe(
      map(response => response.body)
    );
  }

}
