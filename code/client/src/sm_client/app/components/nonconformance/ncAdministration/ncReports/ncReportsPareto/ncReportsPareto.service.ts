'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { NcTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class NcReportsParetoService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getNcTypesForReport(params: BaseRequestDTO) {
    return this.angularDataService.getNcTypesForReport(params).pipe(
      map(response => response.body)
    );
  }

}
