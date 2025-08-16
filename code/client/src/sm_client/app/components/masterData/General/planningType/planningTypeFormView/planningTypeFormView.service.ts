import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { GPlanningTypeUpdateRequestDTO } from '../../../../../common/dataservice/dto/gPlanningTypeUpdateRequestDTO.model';
import { GPlanningTypeRequestDTO } from '../../../../../common/dataservice/dto/gPlanningTypeRequestDTO.model';

@Injectable({
    providedIn: 'root',
  })
  export class PlanningTypeFormViewService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }
    saveOrUpdatePlanningType(params: GPlanningTypeUpdateRequestDTO) {
      return this.angularDataService.saveOrUpdatePlanningType(params)
      .pipe(map(response => response.body));
    }
    listPlanningTypes(params: GPlanningTypeRequestDTO) {
      return this.angularDataService.listPlanningTypes(params).pipe(
          map(response => response.body)
        );
    }
}