// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import {map} from "rxjs/operators";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import { RskProcessReportDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/rskProcessReportDeleteRequestDTO.model";
import { RskProcessReportUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskProcessReportUpdateSaveRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class RskProcessReportTypeService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteRskProcessReportRecord(params: RskProcessReportDeleteRequestDTO) {
    return this.angularDataService.deleteRskProcessReportRecord(params).pipe(
        map(response => response.body)
    );
  }

  updateSaveRskProcessReportRecord(params: RskProcessReportUpdateSaveRequestDTO) {
    return this.angularDataService.updateSaveRskProcessReportRecord(params).pipe(
        map(response => response.body)
    );
  }

}
