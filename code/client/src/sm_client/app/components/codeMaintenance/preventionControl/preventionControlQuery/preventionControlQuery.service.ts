// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { PreventionControlListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/preventionControlListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class PreventionControlQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getPreventionControlList(params: PreventionControlListRequestDTO) {
    return this.angularDataService.getPreventionControlList(params);
  }

}
