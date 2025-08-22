// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {CodeUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/codeUpdateRequestDTO.model";
import {map} from "rxjs/operators";
import {CodeCreateRequestDTO} from "src/sm_client/app/common/dataservice/dto/codeCreateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
  
export class SurveyApprovalFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    updateSurveyApprovalClass(params: CodeUpdateRequestDTO) {
        return this.angularDataService.updateSurveyApprovalClass(params)
            .pipe(map(response => response.body));
    }

    createSurveyApprovalClass(params: CodeCreateRequestDTO) {
        return this.angularDataService.createSurveyApprovalClass(params)
            .pipe(map(response => response.body));
    }
}

