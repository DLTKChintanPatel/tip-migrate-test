// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import {ContractListRequestDTO} from "../../../common/dataservice/dto/contractListRequestDTO.model";
import {map} from "rxjs/operators";

@Injectable({
  providedIn: 'root',
})

export class AmProcessToCommonRelationService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getContractLocationData(params: ContractListRequestDTO) {
    return this.angularDataService.getContractLocationData(params).pipe(
        map(response => response.body)
    );
  }
}
