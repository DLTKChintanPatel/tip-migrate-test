'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GTaskPlanTemplateUpperRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPlanTemplateUpperRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class DmTaskPlanTemplateQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getGTaskPlanTemplateUpperList(params: GTaskPlanTemplateUpperRequestDTO) {
    return this.angularDataService.getGTaskPlanTemplateUpperList(params);
      .pipe(map(response => response.body));
  }
}
