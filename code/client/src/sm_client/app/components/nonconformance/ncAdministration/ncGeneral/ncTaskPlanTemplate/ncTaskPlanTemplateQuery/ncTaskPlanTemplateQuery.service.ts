'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TemplateNameListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/templateNameListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class NcTaskPlanTemplateQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getTemplateNameList(params: TemplateNameListRequestDTO) {
    return this.angularDataService.getTemplateNameList(params);
      .pipe(map(response => response.body));
  }
}
