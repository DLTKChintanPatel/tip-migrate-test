// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { FindPartNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findPartNumberRequestDTO.model';
import { IpSampLevelSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipSampLevelSaveUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class IpMasterRelationService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

    getPartNumberList(params: FindPartNumberRequestDTO) {
        return this.angularDataService.getPartNumberList(params);
    }

    deleteOrReactiveIpMasterRecord(params: IpSampLevelSaveUpdateRequestDTO) {
        return this.angularDataService.deleteOrReactiveIpMasterRecord(params).pipe(
          map(response => response.body)
        );
    }

    getIpSetup() {
        return this.angularDataService.getIpSetup().pipe(
          map(response => response.body)
        );
    }

    getIPPwAdmin() {
        return this.angularDataService.getIPPwAdmin().pipe(
          map(response => response.body)
        );
    }
}
