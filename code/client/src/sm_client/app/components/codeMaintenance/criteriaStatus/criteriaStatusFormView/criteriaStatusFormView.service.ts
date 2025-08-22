// LINT_TAG EE9AFAB2AF213764A26829CD969BDD0255E5F27EBAECC70DA16B0B2346EC1A9D
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CriteriaStatusUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/criteriaStatusUpdateRequestDTO.model';
import { CriteriaStatusHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/criteriaStatusHistRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class CriteriaStatusFormViewService {
  angularDataService: AngularDataService

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  updateSaveCriteriaStatus(params: CriteriaStatusUpdateRequestDTO) {
    return this.angularDataService.updateSaveCriteriaStatus(params).pipe(
      map(response => response.body)
    );
  }

  getCriteriaStatusHist(params: CriteriaStatusHistRequestDTO) {
    return this.angularDataService.getCriteriaStatusHist(params).pipe(
      map(response => response.body)
    );
  }

}
