'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { CaTaskPlanTemplateNameDeleteRequestDTO } from '../../../../../common/dataservice/dto/caTaskPlanTemplateNameDeleteRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class CaTaskPlanTemplateService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteCaTaskPlanUpperData(params: CaTaskPlanTemplateNameDeleteRequestDTO) {
    return this.angularDataService.deleteCaTaskPlanUpperData(params).pipe(
      map(response => response.body)
    );
  }
}
