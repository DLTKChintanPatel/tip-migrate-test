// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AmObjectiveCommentsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amObjectiveCommentsRequestDTO.model';
import { map } from "rxjs/operators";

@Injectable({
  providedIn: 'root',
})

export class AuditObjectiveCommentsQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getObjectiveComments(params: AmObjectiveCommentsRequestDTO) {
    return this.angularDataService.getObjectiveComments(params).pipe(
      map(response => response.body));
  }

}
