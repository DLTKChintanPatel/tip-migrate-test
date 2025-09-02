'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { WorkDayRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workDayRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class AcWorkDayFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveWorkDay(params: WorkDayRequestDTO) {
        return this.angularDataService.saveWorkDay(params).pipe(
            map(response => response.body)
        );
    }
}

