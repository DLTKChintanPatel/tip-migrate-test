'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {CodeRequestDTO} from "src/sm_client/app/common/dataservice/dto/codeRequestDTO.model";
import {map} from "rxjs/operators";

@Injectable({
  providedIn: 'root',
})

export class SupplierStatusQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getSupplierStatusList(params: CodeRequestDTO) {
    return this.angularDataService.getSupplierStatusList(params);
        .pipe(map(response => response.body));
  }
}
