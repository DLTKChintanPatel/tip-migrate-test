// LINT_TAG 8545C7AB4B6AA49CCA44920A22317DB3599CB766F46B54133EF758D99806470F
'use strict';

import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SaveOrUpdateTitleOccupationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveOrUpdateTitleOccupationRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class TitleOccupationService {
  angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateTitleOccupationData(params: SaveOrUpdateTitleOccupationRequestDTO) {
      return this.angularDataService.saveOrUpdateTitleOccupationData(params).pipe(
          map(response => response.body)
        );
  }
}

