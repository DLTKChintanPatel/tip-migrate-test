'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GtCommCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCodeRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class ProcedureToCommonRelationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  listProcedureCode(params: GtCommCodeRequestDTO) {
    return this.angularDataService.listProcedureCode(params).pipe(
      map(response => response)
    );
  }

}
