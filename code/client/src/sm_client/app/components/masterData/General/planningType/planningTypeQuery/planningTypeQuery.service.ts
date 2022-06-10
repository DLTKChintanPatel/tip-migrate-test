// LINT_TAG 321E87AB3D1D59CB3330C44B454356F06F4FC270038B531F6ED24E07179AA552
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { GPlanningTypeRequestDTO } from '../../../../../common/dataservice/dto/gPlanningTypeRequestDTO.model';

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




