'use strict';
import { Injectable } from '@angular/core';
import { GtToolCriticalityRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolCriticalityRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class AssetCriticalityCodeQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  listAssetCriticalityCode( params: GtToolCriticalityRequestDTO ) {
    return this.angularDataService.listAssetCriticality(params);
  }
}
