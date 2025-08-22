// LINT_TAG 6963E966D644E4C9BC07D7723C0B07B7CFC4B269F153528ABAE6831C59A1D3CD
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FindFormLoginIdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model';
import { GtTypeGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTypeGetRequestDTO.model';
import { map } from 'rxjs/operators';
import { GtToolUseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolUseRequestDTO.model';
import { GtIssuedToUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtIssuedToUpdateRequestDTO.model';
import { ValidatePasswordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validatePasswordRequestDTO.model';
import { GtMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class IssuedToUpdateService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getLoginIdList(params: FindFormLoginIdRequestDTO) {
        return this.angularDataService.getLoginIdList(params).pipe(
            map(response => response.body)
        );
    }

    getGtToolUse(params: GtToolUseRequestDTO){
        return this.angularDataService.getGtToolUse(params).pipe(
            map(response => response.body)
        );
    }

    saveGtIssuedToUpdate(params: GtIssuedToUpdateRequestDTO ){
        return this.angularDataService.saveGtIssuedToUpdate(params).pipe(
            map(response => response.body)
        );
    }

    getGtType(params: GtTypeGetRequestDTO) {
        return this.angularDataService.getGtType(params).pipe(
          map(response => response.body)
        );
      }

    validatePassword(params: ValidatePasswordRequestDTO) {
        return this.angularDataService.validatePassword(params).pipe(
            map(response => response.body)
        );
    }

    getGTMasterRecord(params: GtMasterRequestDTO) {
        return this.angularDataService.getGTMasterRecord(params).pipe(
          map(response => response.body)
        );
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoText(params).pipe(
            map(response => response.body)
        );
    }
}
