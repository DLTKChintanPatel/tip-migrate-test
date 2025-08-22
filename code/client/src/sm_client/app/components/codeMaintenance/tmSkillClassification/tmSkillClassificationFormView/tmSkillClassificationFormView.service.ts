// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { SkillClassificationUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/skillClassificationUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
})
  
export class TmSkillClassificationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateTmSkillClassification(params: SkillClassificationUpdateRequestDTO) {
        return this.angularDataService.saveUpdateTmSkillClassification(params).pipe(
          map(response => response.body)
        )
      }
}

