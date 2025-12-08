'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {CodeRequestDTO} from "src/sm_client/app/common/dataservice/dto/codeRequestDTO.model";
import {map} from "rxjs/operators";
import { Observable } from 'rxjs';
import { SurveyApprovalListingResponseDTO } from 'src/sm_client/app/common/dataservice/dto/surveyApprovalListingResponseDTO.model';

@Injectable({
  providedIn: 'root',
})

export class SurveyApprovalQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getSurveyApprovalClass(params: CodeRequestDTO): Observable<SurveyApprovalListingResponseDTO> {
    return this.angularDataService.getSurveyApprovalClass(params).pipe(map(response => response.body));
  }
}
