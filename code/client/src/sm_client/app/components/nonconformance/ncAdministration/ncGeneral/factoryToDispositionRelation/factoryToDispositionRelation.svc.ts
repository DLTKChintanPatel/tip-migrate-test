// LINT_TAG 8BE518E1D6EE68BC8DFB68B236E079D1FD13219CA51CADF38F187C1100FEC0D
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