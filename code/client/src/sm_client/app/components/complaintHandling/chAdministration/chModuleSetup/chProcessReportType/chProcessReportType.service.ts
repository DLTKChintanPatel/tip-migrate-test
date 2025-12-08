'use strict';
import { Injectable } from '@angular/core';
import {map} from "rxjs/operators";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ChProcessReportUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chProcessReportUpdateSaveRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class ChProcessReportTypeService {

  constructor(private angularDataService: AngularDataService) {
  }

  updateSaveChProcessReport(params: ChProcessReportUpdateSaveRequestDTO) {
    return this.angularDataService.updateSaveChProcessReport(params).pipe(
        map(response => response.body)
    );
  }

}
