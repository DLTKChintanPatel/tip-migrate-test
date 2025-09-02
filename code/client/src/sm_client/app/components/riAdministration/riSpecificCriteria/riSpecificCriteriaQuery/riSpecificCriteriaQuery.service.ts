'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { RiSpecCritQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riSpecCritQueryRequestDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class RiSpecificCriteriaQueryService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    getRiSpecificCriteriaList(params: RiSpecCritQueryRequestDTO) {
      return this.angularDataService.riSpecificCriteriaQuery(params)
        .pipe(map(response => response.body));
    }

    getSupplierName(params: SupplierNameRequestDTO) {
      return this.angularDataService.getSupplierName(params);
        .pipe(map(response => response.body));
    }
}
