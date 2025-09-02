'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CaListEscalationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caListEscalationRequestDTO.model';
import { CaTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caTypeRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class CaEscalationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getCaTypeCurrentList( params: CaTypeRequestDTO ) {
    return this.angularDataService.getCaTypeCurrentList(params);
      .pipe(map(response => response.body));
  }

  getCaListForEsca( params: CaListEscalationRequestDTO ) {
    return this.angularDataService.getCaListForEsca(params);
      .pipe(map(response => response.body));
  }
}
