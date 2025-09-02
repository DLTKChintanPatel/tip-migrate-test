'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { RiMasterQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riMasterQueryRequestDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class RiMasterRelationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getRiMasterRelationQueryResult(params: RiMasterQueryRequestDTO) {
    return this.angularDataService.getRiMasterRelationQueryResult(params);
      .pipe(map(response => response.body));
  }

  getSupplierName(params: SupplierNameRequestDTO) {
    return this.angularDataService.getSupplierName(params);
      .pipe(map(response => response.body));
  }
}
