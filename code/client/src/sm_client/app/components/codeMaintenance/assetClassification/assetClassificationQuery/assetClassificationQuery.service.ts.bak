'use strict';
import { Injectable } from '@angular/core';
import { GtToolClassRequestDTO } from 'src/sm_client/app/common/dataservice/dto/GtToolClassRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class AssetClassificationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  listAssetClassification( params: GtToolClassRequestDTO ) {
    return this.angularDataService.listAssetClassification(params);
  }
}
