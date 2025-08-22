// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import {map} from "rxjs/operators";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import { FmeProcessReportDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/fmeProcessReportDeleteRequestDTO.model";
import { FmeProcessReportUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeProcessReportUpdateSaveRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class FmeProcessReportTypeService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteFmeProcessReportRecord(params: FmeProcessReportDeleteRequestDTO) {
    return this.angularDataService.deleteFmeProcessReportRecord(params).pipe(
        map(response => response.body)
    );
  }

  updateSaveFmeProcessReportRecord(params: FmeProcessReportUpdateSaveRequestDTO) {
    return this.angularDataService.updateSaveFmeProcessReportRecord(params).pipe(
        map(response => response.body)
    );
  }

}
