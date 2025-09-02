'use strict';
import { Injectable } from '@angular/core';
import { ModuleSetupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from "rxjs/operators";

@Injectable({
  providedIn: 'root',
})

export class ViewAllocationsService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getModuleSetupData(params: ModuleSetupRequestDTO) {
    return this.angularDataService.getModuleSetupData(params).pipe(
      map(response => response.body)
    );
  }

}
