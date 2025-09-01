'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ViewableAuditTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/viewableAuditTypeListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class AmAuditTypeQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getAuditTypeViewList(params: ViewableAuditTypeListRequestDTO) {
    return this.angularDataService.getAuditTypeViewList(params).pipe(
      map(response => response.body)
    );
  }
}
