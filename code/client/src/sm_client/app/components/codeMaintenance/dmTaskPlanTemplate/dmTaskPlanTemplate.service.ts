'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { GTaskPlanTemplateUpperResponseDTO } from '../../../common/dataservice/dto/gTaskPlanTemplateUpperResponseDTO.model';

@Injectable({
  providedIn: 'root',
})
export class DmTaskPlanTemplateService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  saveOrUpdateGTaskPlanTemplateUpper(params: GTaskPlanTemplateUpperResponseDTO) {
    return this.angularDataService.saveOrUpdateGTaskPlanTemplateUpper(params).pipe(
      map(response => response.body)
    );
  }
}
