// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GtIntervalRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtIntervalRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class IntervalTypeService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteIntervalType(params: GtIntervalRequestDTO) {
    return this.angularDataService.deleteIntervalType(params)
      .pipe(map(response => response.body));
  }
}
