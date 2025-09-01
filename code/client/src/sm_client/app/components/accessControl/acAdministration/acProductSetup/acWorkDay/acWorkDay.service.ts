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
