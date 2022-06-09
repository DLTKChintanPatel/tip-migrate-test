'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { RiskAssessmentLevelUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/riskAssessmentLevelUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})  
export class RiskAssessmentLevelFormViewService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveRiskAssessmentLevelData(params: RiskAssessmentLevelUpdateRequestDTO) {
        return this.angularDataService.saveRiskAssessmentLevelData(params).pipe(
          map(response => response.body)
        );
    }
}