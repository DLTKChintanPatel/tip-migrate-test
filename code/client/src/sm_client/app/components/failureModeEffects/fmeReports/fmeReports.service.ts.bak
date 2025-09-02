'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class FmeReportsService {
  
  constructor(private angularDataService: AngularDataService) {}

  getFmeTypesForReport(params: BaseRequestDTO) {
    return this.angularDataService.getFmeTypesForReport(params).pipe(
      map(response => response.body)
    );
  }

}
