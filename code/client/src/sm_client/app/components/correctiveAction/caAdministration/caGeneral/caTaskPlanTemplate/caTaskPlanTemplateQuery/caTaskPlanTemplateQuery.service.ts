'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { CaTemplateNameListRequestDTO } from '../../../../../../common/dataservice/dto/caTemplateNameListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class CaTaskPlanTemplateQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getCaTemplateNameList(params: CaTemplateNameListRequestDTO) {
    return this.angularDataService.getCaTemplateNameList(params)
      .pipe(map(response => response.body));
  }
}
