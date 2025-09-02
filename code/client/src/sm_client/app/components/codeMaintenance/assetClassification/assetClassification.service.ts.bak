'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GtToolClassRequestDTO } from 'src/sm_client/app/common/dataservice/dto/GtToolClassRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class AssetClassificationService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteAssetClassification(params: GtToolClassRequestDTO) {
    return this.angularDataService.deleteAssetClassification(params)
      .pipe(map(response => response.body));
  }
}