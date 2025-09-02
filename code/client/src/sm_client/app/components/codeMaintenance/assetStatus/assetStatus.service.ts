'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {KeywordRequestDTO} from "src/sm_client/app/common/dataservice/dto/keywordRequestDTO.model";
import {map} from "rxjs/operators";
import {AssetStatusRequestDTO} from "src/sm_client/app/common/dataservice/dto/assetStatusRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class AssetStatusService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteOrReactivateAssetStatus(params: AssetStatusRequestDTO) {
    return this.angularDataService.deleteAssetStatus(params);
        .pipe(map(response => response.body));
  }
}
