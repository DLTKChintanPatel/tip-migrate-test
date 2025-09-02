'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GtCategoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCategoryRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class AssetCategoryQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  listAssetCategory( params: GtCategoryRequestDTO ) {
    return this.angularDataService.listAssetCategory(params);
      .pipe(map(response => response.body));
  }
}
