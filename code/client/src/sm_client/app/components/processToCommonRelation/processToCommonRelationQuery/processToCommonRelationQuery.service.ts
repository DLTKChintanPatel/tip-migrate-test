'use strict';
import { Injectable } from '@angular/core';
import { GetProcessCodesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getProcessCodesRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class ProcessToCommonRelationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  findProcessCodeList(params: GetProcessCodesRequestDTO) {
    return this.angularDataService.findProcessCodeList(params);
  }

}
