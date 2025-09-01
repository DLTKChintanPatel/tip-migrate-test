'use strict';
import { Injectable } from '@angular/core';
import {map} from "rxjs/operators";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {SnProcReportTypeSaveUpdateDeleteRequestDTO} from "src/sm_client/app/common/dataservice/dto/snProcReportTypeSaveUpdateDeleteRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class SnProcessReportTypeService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  saveUpdateDelSnProcessRptType(params: SnProcReportTypeSaveUpdateDeleteRequestDTO ) {
    return this.angularDataService.saveUpdateDelSnProcessRptType(params).pipe(
        map(response => response.body)
    );
  }
}
