'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DetectionControlListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/detectionControlListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class DetectionControlQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getDetectionControlList(params: DetectionControlListRequestDTO) {
    return this.angularDataService.getDetectionControlList(params).pipe(
      map(response => response.body)
    );
  }
}
