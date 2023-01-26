// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { RISetupVersionRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rISetupVersionRequestDTO.model';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class IntegrationService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }
  getMemoText(params: MemoRequestDTO) {
    return this.angularDataService.getMemo(params)
        .pipe(map(response => response.body));
  }

  getRiSetup(params: BusinessUnitOnlyRequestDTO) {
    return this.angularDataService.getRiSetup(params).pipe(
        map(response => response.body)
    );
  }

  getRiSetupVersion(params: RISetupVersionRequestDTO) {
    return this.angularDataService.getRiSetupVersion(params).pipe(
        map(response => response.body)
    );
  }

  getRiPwAdmin(params: pwAdminRequestDTO) {
    return this.angularDataService.getRiPwAdmin(params).pipe(
        map(response => response.body)
    );
  }
}
