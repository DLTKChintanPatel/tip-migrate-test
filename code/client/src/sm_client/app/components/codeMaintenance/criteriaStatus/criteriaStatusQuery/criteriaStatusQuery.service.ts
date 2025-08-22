// LINT_TAG 3F029FD38C7114B2ED5BACE94FEEFD954891A5EE6E28D5E312E53A718D629D77
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CriteriaStatusListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/criteriaStatusListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class CriteriaStatusQueryService {
    angularDataService: AngularDataService

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getCriteriaStatusList(params: CriteriaStatusListRequestDTO) {
      return this.angularDataService.getCriteriaStatusList(params).pipe(
        map(response => response.body)
      );
    }
}