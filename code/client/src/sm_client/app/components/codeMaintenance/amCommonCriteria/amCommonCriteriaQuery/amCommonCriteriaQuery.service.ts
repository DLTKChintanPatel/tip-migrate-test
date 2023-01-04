// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GetAuditCommonCriteriaListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAuditCommonCriteriaListRequestDTO.model';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class AmCommonCriteriaQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getAmCommonCriteriaList(params: GetAuditCommonCriteriaListRequestDTO) {
    return this.angularDataService.findCommonCritForAudit(params).pipe(
      map(response => response.body)
    );
}

}
