'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ContractListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/contractListRequestDTO.model';
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
  providedIn: 'root',
})

export class ContractToProgramRelationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getContractList(params: ContractListRequestDTO) {
    return this.angularDataService.getContractList(params).pipe(
      map(response => response.body)
    );
  }

}
