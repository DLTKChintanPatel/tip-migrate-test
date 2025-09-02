'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiFaiReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riFaiReportRequestDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class RiFaiReportService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }
  getSupplierName(params: SupplierNameRequestDTO) {
    return this.angularDataService.getSupplierName(params).pipe(
      map(response => response.body)
    );
  }

  evaluateRIFAIRecords(params: RiFaiReportRequestDTO) {
    return this.angularDataService.evaluateRIFAIRecords(params);
  }

}
