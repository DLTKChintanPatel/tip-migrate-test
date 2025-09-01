'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GetContractRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getContractRequestDTO.model';
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
  providedIn: 'root',
})

export class ProjectToPlanApprovalRelationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getContractProjectList(params: GetContractRequestDTO) {
    return this.angularDataService.getContractProjectList(params).pipe(
      map(response => response.body)
    );
  }

}
