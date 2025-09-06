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
