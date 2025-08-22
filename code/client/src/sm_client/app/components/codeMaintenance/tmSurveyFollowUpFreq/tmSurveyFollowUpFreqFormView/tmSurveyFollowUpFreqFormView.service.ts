// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { SurveyFollowUpUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/surveyFollowUpUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class TmSurveyFollowUpFreqFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateTmSurveyFollowUpFreq(params: SurveyFollowUpUpdateRequestDTO) {
        return this.angularDataService.saveUpdateTmSurveyFollowUpFreq(params).pipe(
            map(response => response.body)
        )
    }
}

