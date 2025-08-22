// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import {map} from "rxjs/operators";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CmProcessReportDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmProcessReportDeleteRequestDTO.model";
import { CmProcessReportUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmProcessReportUpdateSaveRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class CmProcessReportTypeService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteCmProcessReportRecord(params: CmProcessReportDeleteRequestDTO) {
    return this.angularDataService.deleteCmProcessReportRecord(params).pipe(
        map(response => response.body)
    );
  }

  updateSaveCmProcessReportRecord(params: CmProcessReportUpdateSaveRequestDTO) {
    return this.angularDataService.updateSaveCmProcessReportRecord(params).pipe(
        map(response => response.body)
    );
  }

}
