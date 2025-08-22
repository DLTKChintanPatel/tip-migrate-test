// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { SurveyFollowUpUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/surveyFollowUpUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class TmSurveyFollowUpFreqService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteOrReactivateTmSurveyFollowUpFreq(params: SurveyFollowUpUpdateRequestDTO) {
    return this.angularDataService.saveUpdateTmSurveyFollowUpFreq(params).pipe(
        map(response => response.body)
    )
}

}
