// LINT_TAG 321E87AB3D1D59CB3330C44B454356F06F4FC270038B531F6ED24E07179AA552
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

