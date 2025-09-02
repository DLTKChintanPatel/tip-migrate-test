'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { SnTransHistUpdateDelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/snTransHistUpdateDelRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class TraceableElementTransactionsService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getSnSetup() {
    return  this.angularDataService.getSnSetup().pipe(
        map(response => response.body)
    )
  }

  getNcPwAdmin(params: pwAdminRequestDTO) {
    return  this.angularDataService.getNcPwAdmin(params).pipe(
        map(response => response.body)
    )
  }

  updateDelTraceElemTransactions(params: SnTransHistUpdateDelRequestDTO) {
    return  this.angularDataService.updateDelTraceElemTransactions(params).pipe(
        map(response => response.body)
    )
  }
}
