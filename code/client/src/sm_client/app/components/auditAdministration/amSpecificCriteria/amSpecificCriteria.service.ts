'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AuditSpecificCriteriaUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/auditSpecificCriteriaUpdateRequestDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class AmSpecificCriteriaService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  updateAmSpecificCriteria(params: AuditSpecificCriteriaUpdateRequestDTO) {
    return this.angularDataService.updateAmSpecificCriteria(params)
      .pipe(map(response => response.body));
  }

  getSupplierName(params: SupplierNameRequestDTO) {
    return this.angularDataService.getSupplierName(params);
      .pipe(map(response => response.body));
  }
}