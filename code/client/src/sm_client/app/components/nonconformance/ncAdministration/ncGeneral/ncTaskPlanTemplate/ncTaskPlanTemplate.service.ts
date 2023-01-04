'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NcTaskPlanTemplateNameDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncTaskPlanTemplateNameDeleteRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class NcTaskPlanTemplateService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteTaskPlanUpperData(params: NcTaskPlanTemplateNameDeleteRequestDTO) {
    return this.angularDataService.deleteTaskPlanUpperData(params).pipe(
      map(response => response.body)
    );
  }
}
