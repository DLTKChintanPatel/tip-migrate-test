'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NcListEscalationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncListEscalationRequestDTO.model';
import { NcTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class NcEscalationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getNcTypeListForCodeMaintenance( params: NcTypeRequestDTO ) {
    return this.angularDataService.getNcTypeListForCodeMaintenance(params);
      .pipe(map(response => response.body));
  }

  getNcListForEsca( params: NcListEscalationRequestDTO ) {
    return this.angularDataService.getNcListForEsca(params);
      .pipe(map(response => response.body));
  }
}
