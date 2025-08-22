// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { InspectionLevelUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/domain/inspectionLevelUpdateRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class InspectionLevelService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  saveOrUpdateRecord(params: InspectionLevelUpdateRequestDTO) {
    return this.angularDataService.saveOrUpdateInspectionLevel(params).pipe(
        map(response => response.body)
    );
  }

}
