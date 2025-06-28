// LINT_TAG 6B92DB77C1CCFAF84FB4FAB3CDF09E5B1FDA9E20CC403392F129D6F72BA24DDF
'use strict';

import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { IpTypeSaveDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipTypeSaveDeleteRequestDTO.model';
import { IpTypeBaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipTypeBaseRequestDTO.model';
import { OperationStatusListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/operationStatusListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class IpTypeParamsService {
    constructor(private angularDataService: AngularDataService) {
    }

    saveIpdateDeleteIpType(params: IpTypeSaveDeleteRequestDTO) {
        return this.angularDataService.saveIpdateDeleteIpType(params)
            .pipe(map(response => response.body));
    }

    getIpTypeHistoryList(params: IpTypeBaseRequestDTO) {
        return this.angularDataService.getIpTypeHistoryList(params)
            .pipe(map(response => response.body));
    }

    getOperationStatusList(params: OperationStatusListRequestDTO) {
        return this.angularDataService.getOperationStatusList(params)
            .pipe(map(response => response.body));
    }
}