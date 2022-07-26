'use strict';
import { Injectable } from '@angular/core';
import { map } from "rxjs/operators";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GdProgramToLoginListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gdProgramToLoginListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class ProgramToPlanApprovalRelationService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getGdProgramToLoginList(params: GdProgramToLoginListRequestDTO) {
    return this.angularDataService.getGdProgramToLoginList(params).pipe(
      map(response => response.body)
    );
  }
}
