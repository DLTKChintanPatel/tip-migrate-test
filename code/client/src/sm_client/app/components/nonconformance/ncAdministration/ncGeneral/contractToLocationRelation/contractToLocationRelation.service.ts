'use strict';
import { Injectable } from '@angular/core';
import { map } from "rxjs/operators";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ContractListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/contractListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class ContractToLocationRelationService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getContractLocationData(params: ContractListRequestDTO) {
    return this.angularDataService.getContractLocationData(params).pipe(
      map(response => response.body)
    );
  }

}
