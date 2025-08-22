// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ApqListEscalationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ApqListEscalationRequestDTO.model';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class ApqEscalationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getApqTypeListforCurrentBu(params: BaseRequestDTO) {
    return this.angularDataService.getApqTypeListforCurrentBu(params).pipe(
        map(response => response.body)
    )
}

 getApqListForEscApq(params: ApqListEscalationRequestDTO) {
    return this.angularDataService.getApqListForEscApq(params).pipe(
        map(response => response.body)
    )
}

}
