'use strict';
import { Injectable } from '@angular/core';
import { GtCommToCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/GtCommToCritRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from "rxjs/operators";

@Injectable({
  providedIn: 'root',
})

export class ProcedureToCommonRelationService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getCommToCritData(params: GtCommToCritRequestDTO) {
    return this.angularDataService.getCommonRelationList(params).pipe(
      map(response => response.body)
    );
  }

}
