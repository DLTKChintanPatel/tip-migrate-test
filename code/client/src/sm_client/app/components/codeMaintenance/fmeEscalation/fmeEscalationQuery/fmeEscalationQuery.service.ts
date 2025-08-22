// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { FmeListEscalationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeListEscalationRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class FmeEscalationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getFmeListForEscFme(params: FmeListEscalationRequestDTO) {
    return this.angularDataService.getFmeListForEscFme(params).pipe(
      map(response => response.body)
    )
  }

  getFmeTypeListforCurrentBu(params) {
    return this.angularDataService.getFmeTypeListforCurrentBu(params).pipe(
      map(response => response.body)
    );
}

}
