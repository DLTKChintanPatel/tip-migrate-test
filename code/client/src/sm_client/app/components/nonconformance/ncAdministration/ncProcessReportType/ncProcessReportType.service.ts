'use strict';
import { Injectable } from '@angular/core';
import {map} from "rxjs/operators";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {NcProcessReportTypeRequestDTO} from "src/sm_client/app/common/dataservice/dto/ncProcessReportTypeRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class NcProcessReportTypeService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  updateSaveDeleteNcProcessReportRecord(params: NcProcessReportTypeRequestDTO) {
    return this.angularDataService.saveUpdateNcProcessReportType(params).pipe(
        map(response => response.body)
    );
  }

}
