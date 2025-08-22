// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {ChangePriorityListRequestDTO} from "src/sm_client/app/common/dataservice/dto/changePriorityListRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class ChangePriorityQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getChangePriorityList(params: ChangePriorityListRequestDTO) {
    return this.angularDataService.getChangePriorityList(params)
        .pipe(map(response => response.body));
  }
}
