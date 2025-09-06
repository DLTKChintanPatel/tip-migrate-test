'use strict';

import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DefectLocationListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectLocationListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class DefectLocationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getDefectLocationList(params: DefectLocationListRequestDTO) {
    return this.angularDataService.getDefectLocationList(params).pipe(
      map(response => response.body)
    );
  }
}
