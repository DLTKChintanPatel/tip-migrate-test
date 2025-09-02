'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {SupplierStatusCodeUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierStatusCodeUpdateRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class SupplierStatusService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  reactivateSupplierStatus(params: SupplierStatusCodeUpdateRequestDTO) {
    return this.angularDataService.reactivateSupplierStatus(params);
        .pipe(map(response => response.body));
  }

  deleteSupplierStatus(params: SupplierStatusCodeUpdateRequestDTO) {
    return this.angularDataService.deleteSupplierStatus(params);
        .pipe(map(response => response.body));
  }
}
