'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CharManagementQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/charManagementQueryRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class CharManagementQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  queryCharManagement(params: CharManagementQueryRequestDTO) {
    return this.angularDataService.queryCharManagement(params).pipe(
      map(response => response.body)
    );
  }

}
