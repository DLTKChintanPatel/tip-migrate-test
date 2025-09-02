'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GetPartGroupForAMRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getPartGroupForAMRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class PartGroupToCommonCritQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }
  getPartGroupListForPartGroupToCommonRel(params: GetPartGroupForAMRequestDTO) {
    return this.angularDataService.getPartGroupListForPartGroupToCommonRel(params).pipe(
      map(response => response.body)
    );
  }
}
