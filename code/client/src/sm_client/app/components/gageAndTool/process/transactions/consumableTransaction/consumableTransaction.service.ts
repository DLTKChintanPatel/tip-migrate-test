// LINT_TAG 5072A5E2D0CC5478BE89E389D7CEA5A2F3D42F1C492C3361E287C675FC7639C1
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { GtTypeGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTypeGetRequestDTO.model';
import { FindFormLoginIdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model';
import { GtInventoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtInventoryListRequestDTO.model';
import { ValidatePasswordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validatePasswordRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class ConsumableTransactionService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getGtType(params: GtTypeGetRequestDTO) {
        return this.angularDataService.getGtType(params).pipe(
            map(response => response.body)
        );
    }

    getLoginIdList(params: FindFormLoginIdRequestDTO) {
        return this.angularDataService.getLoginIdList(params).pipe(
            map(response => response.body)
        );
    }

    validatePassword(params: ValidatePasswordRequestDTO) {
        return this.angularDataService.validatePassword(params).pipe(
            map(response => response.body)
        );
    }

    getConsumableInventoryList(params: GtInventoryListRequestDTO) {
        return this.angularDataService.getConsumableInventoryListCM(params).pipe(
            map(response => response.body)
        );
    }
}