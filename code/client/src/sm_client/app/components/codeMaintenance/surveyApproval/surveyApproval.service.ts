'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {CodeUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/codeUpdateRequestDTO.model";
import {map} from "rxjs/operators";

@Injectable({
  providedIn: 'root',
})

export class SurveyApprovalService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  reactivateSurveyApprovalClass(params: CodeUpdateRequestDTO) {
    return this.angularDataService.reactivateSurveyApprovalClass(params);
        .pipe(map(response => response.body));
  }

  deleteSurveyApprovalClass(params: CodeUpdateRequestDTO) {
    return this.angularDataService.deleteSurveyApprovalClass(params);
        .pipe(map(response => response.body));
  }

}
