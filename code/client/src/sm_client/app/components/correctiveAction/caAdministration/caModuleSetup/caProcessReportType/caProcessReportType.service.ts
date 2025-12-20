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
