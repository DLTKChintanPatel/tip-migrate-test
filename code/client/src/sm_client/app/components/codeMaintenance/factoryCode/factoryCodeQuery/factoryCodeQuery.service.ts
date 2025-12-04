'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FactoryCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryCodeListRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class FactoryCodeQueryService {
    angularDataService: AngularDataService;
    
    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    listFactoryCodes(params: FactoryCodeListRequestDTO) {
        return this.angularDataService.listFactoryCodes(params).pipe(
            map(response => response.body));
    }
}