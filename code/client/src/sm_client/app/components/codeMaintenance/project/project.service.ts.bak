'use strict';

import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ProjectUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pojectUpdateRequestDTO.model';

@Injectable({
  providedIn: 'root'
})

export class ProjectService {
    angularDataService: AngularDataService;
 
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }
    saveOrUpdateRecord(params: ProjectUpdateRequestDTO) {
      return this.angularDataService.saveOrUpdateProject(params).pipe(
          map(response => response.body)
        );
  }
}