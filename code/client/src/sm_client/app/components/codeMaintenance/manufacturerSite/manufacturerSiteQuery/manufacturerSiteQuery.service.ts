// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {ManufacturerSiteListRequestDTO} from "src/sm_client/app/common/dataservice/dto/manufacturerSiteListRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class ManufacturerSiteQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getManufacturerSiteList(params: ManufacturerSiteListRequestDTO) {
    return this.angularDataService.getManufacturerSiteListForCodeMaintenance(params)
        .pipe(map(response => response.body));
  }
}
