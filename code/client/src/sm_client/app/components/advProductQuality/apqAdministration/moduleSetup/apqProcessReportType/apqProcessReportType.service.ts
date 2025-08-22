// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import {map} from "rxjs/operators";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {ApqProcessReportDeleteRequestDTO} from "src/sm_client/app/common/dataservice/dto/apqProcessReportDeleteRequestDTO.model";
import { ApqProcessReportUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apqProcessReportUpdateSaveRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class ApqProcessReportTypeService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteApqProcessReportRecord(params: ApqProcessReportDeleteRequestDTO) {
    return this.angularDataService.deleteApqProcessReportRecord(params).pipe(
        map(response => response.body)
    );
  }

  updateSaveApqProcessReportRecord(params: ApqProcessReportUpdateSaveRequestDTO) {
    return this.angularDataService.updateSaveApqProcessReportRecord(params).pipe(
        map(response => response.body)
    );
  }

}
