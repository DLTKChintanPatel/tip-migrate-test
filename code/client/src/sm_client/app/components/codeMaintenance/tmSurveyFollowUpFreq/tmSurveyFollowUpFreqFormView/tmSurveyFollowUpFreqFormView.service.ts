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

