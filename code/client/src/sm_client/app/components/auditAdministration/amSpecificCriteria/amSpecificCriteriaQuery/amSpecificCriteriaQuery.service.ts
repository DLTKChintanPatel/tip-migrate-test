'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GetAmSpecificCriteriaListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAmSpecificCriteriaListRequestDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class AmSpecificCriteriaQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  queryAmSpecificCriteria(params: GetAmSpecificCriteriaListRequestDTO) {
    return this.angularDataService.queryAmSpecificCriteria(params)
      .pipe(map(response => response.body));
  }

  getSupplierName(params: SupplierNameRequestDTO) {
    return this.angularDataService.getSupplierName(params);
      .pipe(map(response => response.body));
  }
}
