// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { snSetupResponseDTO } from 'src/sm_client/app/common/dataservice/dto/snSetupResponseDTO.model';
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
