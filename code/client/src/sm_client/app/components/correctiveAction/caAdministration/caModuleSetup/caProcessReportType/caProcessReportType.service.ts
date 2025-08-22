// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import {map} from "rxjs/operators";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CaProcessReportUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caProcessReportUpdateSaveRequestDTO.model';
import {CaProcessReportRequestDTO} from "src/sm_client/app/common/dataservice/dto/caProcessReportRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class CaProcessReportTypeService {

  constructor(private angularDataService: AngularDataService) {
  }

  deleteCaProcessReportRecord(params: CaProcessReportRequestDTO) {
    return this.angularDataService.deleteCaProcessReportRecord(params).pipe(
        map(response => response.body)
    );
  }

  updateSaveCaProcessReportRecord(params: CaProcessReportUpdateSaveRequestDTO) {
    return this.angularDataService.updateSaveCaProcessReportRecord(params).pipe(
        map(response => response.body)
    );
  }

}
