'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { EnvironmentListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/environmentListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class EnvironmentQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getEnvironmentList(params: EnvironmentListRequestDTO) {
    return this.angularDataService.getEnvironmentListForCodeMaintenance(params).pipe(
      map(response => response.body)
    );
  }

}
