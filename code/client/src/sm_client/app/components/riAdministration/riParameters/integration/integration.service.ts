// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { BusinessUnitOnlyRequestDTO } from '../../../../common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { MemoRequestDTO } from '../../../../common/dataservice/dto/memoRequestDTO.model';
import { pwAdminRequestDTO } from '../../../../common/dataservice/dto/pwAdminRequestDTO.model';
import { RISetupVersionRequestDTO } from '../../../../common/dataservice/dto/rISetupVersionRequestDTO.model';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class IntegrationService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }
}
