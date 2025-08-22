// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {SupplierNameRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import {RiMaintainLocByInspListRequestDTO} from "src/sm_client/app/common/dataservice/dto/riMaintainLocByInspListRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class RiMaintainLocByInspectionQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getRiMaintainLocByInspList(params : RiMaintainLocByInspListRequestDTO) {
    return this.angularDataService.getRiMaintainLocByInspList(params).pipe(
        map(response => response.body)
    );
  }

  getSupplierName(params: SupplierNameRequestDTO) {
    return this.angularDataService.getSupplierName(params).pipe(
        map(response => response.body)
    );
  }
}
