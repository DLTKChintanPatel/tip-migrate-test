// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { RISetupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rISetupRequestDTO.model';
import { RISetupVersionRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rISetupVersionRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class RiParametersService {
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

    createRevision(params: RISetupRequestDTO) {
      return this.angularDataService.saveRiSetup(params).pipe(
          map(response => response.body)
      );
    }

}
