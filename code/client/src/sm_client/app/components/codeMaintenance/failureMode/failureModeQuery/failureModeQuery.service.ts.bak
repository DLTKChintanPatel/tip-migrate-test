'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FailureModeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/failureModeListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class FailureModeQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getFailureModeList(params: FailureModeListRequestDTO) {
    return this.angularDataService.getFailureModeList(params);
  }

}
