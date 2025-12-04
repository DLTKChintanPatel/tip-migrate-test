'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AssetLimitationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/assetLimitationRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class AssetLimitationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getAssetLimitationList(params: AssetLimitationRequestDTO) {
    return this.angularDataService.getAssetLimitationList(params).pipe(
      map(response => response.body)
    );
  }
}
