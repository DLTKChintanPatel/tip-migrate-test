'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ProgramCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programCodeListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class ProgramToPlanApprovalRelationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getProgramCodeList(params: ProgramCodeListRequestDTO) {
    return this.angularDataService.getProgramCodeList(params).pipe(
      map(response => response.body)
    );
  }

}
