'use strict';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { RiskAssessmentLevelListRequestDTO } from "src/sm_client/app/common/dataservice/dto/riskAssessmentLevelListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})  
export class RiskAssessmentLevelQueryService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getRiskAssessmentLevelListByQuery(params: RiskAssessmentLevelListRequestDTO) {
        return this.angularDataService.getRiskAssessmentLevelListByQuery(params).pipe(
          map(response => response.body)
        );
    }
}
