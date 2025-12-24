'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GtToolFamilyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolFamilyRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class AssetFamilyQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getAssetFamilyList(params: GtToolFamilyRequestDTO) {
    return this.angularDataService.getAssetFamilyListCM(params).pipe(
      map(response => response.body)
    );
  }
}
