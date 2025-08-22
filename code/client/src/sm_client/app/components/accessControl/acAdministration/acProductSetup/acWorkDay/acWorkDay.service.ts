// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { WorkDaysNewRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workDaysNewRequestDTO.model';
import { WorkDayRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workDayRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class AcWorkDayService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  newWorkDays(params: WorkDaysNewRequestDTO) {
    return this.angularDataService.newWorkDays(params).pipe(
      map(response => response.body)
    );
  }

  deleteWorkDay(params: WorkDayRequestDTO) {
    return this.angularDataService.deleteWorkDay(params).pipe(
      map(response => response.body)
    );
  }

}
