'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GDepartmentsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDepartmentsRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class DmDepartmentToApprovalRelationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }
  getGDepartmentsQueryList(params: GDepartmentsRequestDTO) {
    return this.angularDataService.getGDepartmentsQueryList(params);
    .pipe(map(response => response.body));;
  }
}
