// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DetectionControlUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/detectionControlUpdateRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class DetectionControlService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  saveUpdateDetectionControl(params: DetectionControlUpdateRequestDTO) {
    return this.angularDataService.saveUpdateDetectionControl(params).pipe(
        map(response => response.body));
}
}
