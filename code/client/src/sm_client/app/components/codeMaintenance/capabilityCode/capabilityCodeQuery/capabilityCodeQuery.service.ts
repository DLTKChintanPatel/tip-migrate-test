'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {ChangePriorityListRequestDTO} from "src/sm_client/app/common/dataservice/dto/changePriorityListRequestDTO.model";
import {map} from "rxjs/operators";
import {CapabilityCodesListRequestDTO} from "src/sm_client/app/common/dataservice/dto/capabilityCodesListRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class CapabilityCodeQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getCapabilityCodeList(params: CapabilityCodesListRequestDTO) {
    return this.angularDataService.getCapabilityCodeList(params);
        .pipe(map(response => response.body));
  }
}
