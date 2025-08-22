// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { GetAQLListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAQLListRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { RISetupVersionRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rISetupVersionRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class DefaultService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

      getAqlSampleList(params: GetAQLListRequestDTO) {
        return this.angularDataService.getAqlSampleList(params).pipe(
            map(response => response.body)
        );
    }
}

