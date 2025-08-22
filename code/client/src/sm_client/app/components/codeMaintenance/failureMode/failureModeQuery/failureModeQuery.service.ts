// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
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
