'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { FactoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})

export class FactoryToDispositionRelationService {
    angularDataService: AngularDataService;

    constructor (angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getFactoryDispCommentsData(params: FactoryListRequestDTO) {
        return this.angularDataService.getFactoryDispCommentsData(params).pipe(
            map(response => response.body)
        );
    }
}