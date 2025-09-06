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
