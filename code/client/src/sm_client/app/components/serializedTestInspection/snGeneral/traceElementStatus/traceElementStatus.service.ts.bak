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
