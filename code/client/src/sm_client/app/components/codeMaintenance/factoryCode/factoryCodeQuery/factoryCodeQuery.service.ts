// LINT_TAG 67DB9D51E19C78815A79CFF68F7C5CC133B235A757F481C59FDF975493E28D53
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