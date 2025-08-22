// LINT_TAG 36C214A60EB321D68A4335DFE65A27A794E84AF3B7BE58B3386BE41AE26459CE
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { FactoryCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryCodeUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class FactoryCodeService {
    angularDataService: AngularDataService
    constructor (angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateFactoryCode(params: FactoryCodeUpdateRequestDTO) {
        return this.angularDataService.saveUpdateFactoryCode(params).pipe(
            map(response => response.body)
        );
    }
}