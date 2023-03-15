// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TraceElementStatusUpdateDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/traceElementStatusUpdateDeleteRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class TraceElementStatusService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  updateDelTraceElementStatus(params: TraceElementStatusUpdateDeleteRequestDTO) {
      return  this.angularDataService.updateDelTraceElementStatus(params).pipe(
          map(response => response.body)
      )
  }


}
