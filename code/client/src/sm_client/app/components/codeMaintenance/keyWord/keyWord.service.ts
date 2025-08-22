// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {KeywordRequestDTO} from "src/sm_client/app/common/dataservice/dto/keywordRequestDTO.model";
import {map} from "rxjs/operators";

@Injectable({
  providedIn: 'root',
})

export class KeyWordService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteOrReactivateKeywordRecord(params: KeywordRequestDTO) {
    return this.angularDataService.deleteOrReactivateKeywordRecord(params)
        .pipe(map(response => response.body));
  }
}
