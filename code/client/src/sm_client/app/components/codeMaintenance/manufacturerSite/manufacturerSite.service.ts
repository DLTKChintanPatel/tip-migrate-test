'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {ManufacturerSiteUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/manufacturerSiteUpdateRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class ManufacturerSiteService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteReactiveManufacturerSite(params: ManufacturerSiteUpdateRequestDTO) {
    return this.angularDataService.saveOrUpdateManufacturerSite(params);
        .pipe(map(response => response.body));
  }
}
