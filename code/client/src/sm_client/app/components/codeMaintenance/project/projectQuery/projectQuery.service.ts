'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GetContractRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getContractRequestDTO.model';

@Injectable({
    providedIn: 'root',
  })

export class ProjectQueryService {
    angularDataService: AngularDataService;
 
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    getProjectList(params: GetContractRequestDTO) {
        return this.angularDataService.getProjectListForCodeMaintenance(params).pipe(
            map(response => response.body)
          );
    }

}

