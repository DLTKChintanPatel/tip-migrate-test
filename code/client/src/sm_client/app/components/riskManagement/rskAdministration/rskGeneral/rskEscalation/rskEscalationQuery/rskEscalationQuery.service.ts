// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { RskListForEscRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskListForEscRequestDTO.model';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class RskEscalationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getRskTypeListforCurrentBu(params: BaseRequestDTO) {
    return this.angularDataService.getRskTypeListforCurrentBu(params).pipe(
      map(response => response.body)
    );
  }

  getRskListForEscRsk(params: RskListForEscRequestDTO) {
    return this.angularDataService.getRskListForEscRsk(params).pipe(
      map(response => response.body)
    );
  }
}
