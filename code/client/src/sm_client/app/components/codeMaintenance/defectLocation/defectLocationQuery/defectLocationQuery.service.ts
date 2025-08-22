// LINT_TAG 18DDDCF5DA6C820D427C3BF279FC6B1FF7EB9684B2D2A1DB5ECFDB779C04EBBE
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
