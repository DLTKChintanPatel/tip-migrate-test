'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ProjectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/projectListRequestDTO.model';
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
  providedIn: 'root',
})

export class ProjectToProgramRelationService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getProjectProgramData(params: ProjectListRequestDTO) {
    return this.angularDataService.getProjectProgramData(params).pipe(
      map(response => response.body)
    );
  }

}
