'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { CmListEscalationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmListEscalationRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class CmEscalationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getCmTypeListforCurrentBu( params: BaseRequestDTO ) {
    return this.angularDataService.getCmTypeListforCurrentBu(params)
      .pipe(map(response => response.body));
  }

  getCmListForEscCm( params: CmListEscalationRequestDTO ) {
    return this.angularDataService.getCmListForEscCm(params);
      .pipe(map(response => response.body));
  }
}
