// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import {map} from "rxjs/operators";
import {AngularDataService} from "../../../../../common/dataservice/angularDataService.service";
import { ChProcessReportUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chProcessReportUpdateSaveRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class ChProcessReportTypeService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  updateSaveChProcessReport(params: ChProcessReportUpdateSaveRequestDTO) {
    return this.angularDataService.updateSaveChProcessReport(params).pipe(
        map(response => response.body)
    );
  }

}
