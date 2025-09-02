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
