'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ProjectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/projectListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class ProjectToNcrApprovalRelationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }
  
  getNCProjectList(params: ProjectListRequestDTO) {
    return this.angularDataService.getNCProjectList(params).pipe(
      map(response => response.body)
    );
  }
}
