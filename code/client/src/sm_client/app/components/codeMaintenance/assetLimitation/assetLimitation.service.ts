'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AssetLimitationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/assetLimitationRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class AssetLimitationService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }
  deleteAssetLimitation(params: AssetLimitationRequestDTO) {
    return this.angularDataService.deleteAssetLimitation(params).pipe(
      map(response => response.body)
    );
  }

}
