// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { SupplierNameRequestDTO } from '../../../../../common/dataservice/dto/supplierNameRequestDTO.model';
import { TraceElemTransactionsQueryRequestDTO } from '../../../../../common/dataservice/dto/traceElemTransactionsQueryRequestDTO.model';
import { WorkOrderRequestDTO } from '../../../../../common/dataservice/dto/workOrderRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class TraceableElementTransactionsQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getTraceElemTransactionsQueryResult(params: TraceElemTransactionsQueryRequestDTO) {
    return  this.angularDataService.getTraceElemTransactionsQueryResult(params).pipe(
        map(response => response.body)
    )
  }

  getWorkOrder(params: WorkOrderRequestDTO) {
    return  this.angularDataService.getWorkOrder(params).pipe(
        map(response => response.body)
    )
  }

  validateSupplier(params: SupplierNameRequestDTO) {
    return  this.angularDataService.getSupplierName(params).pipe(
        map(response => response.body)
    )
  }
}
