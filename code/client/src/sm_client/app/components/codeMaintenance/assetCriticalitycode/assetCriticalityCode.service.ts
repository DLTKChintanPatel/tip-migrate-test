'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GtToolCriticalityRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolCriticalityRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class AssetCriticalityCodeService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteAssetCriticality( params: GtToolCriticalityRequestDTO ) {
    return this.angularDataService.deleteAssetCriticality(params);
      .pipe(map(response => response.body));
  }
}