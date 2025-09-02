'use strict';
import { Injectable } from '@angular/core';
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {BaseRequestDTO} from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class CaReportsService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

    getCaTypesForReport(params: BaseRequestDTO) {
        return this.angularDataService.getCaTypesForReport(params).pipe(
            map(response => response.body)
        );
    }

}
