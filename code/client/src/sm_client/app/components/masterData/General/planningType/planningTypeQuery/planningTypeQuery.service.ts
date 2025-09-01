'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GPlanningTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gPlanningTypeRequestDTO.model';

@Injectable({
    providedIn: 'root',
  })

export class PlanningTypeQueryService {
    angularDataService: AngularDataService;
 
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }
  
    listPlanningTypes(params: GPlanningTypeRequestDTO) {
      return this.angularDataService.listPlanningTypes(params).pipe(
          map(response => response.body)
        );
    }

}

