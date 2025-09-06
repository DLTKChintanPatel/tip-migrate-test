'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MassDocReassignQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/massDocReassignQueryRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class MassDocReassignmentQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getMassDocReassignmentQueryList(params: MassDocReassignQueryRequestDTO) {
    return this.angularDataService.getMassDocReassignmentQueryList(params).pipe(
      map(response => response.body)
    );
  }
}
