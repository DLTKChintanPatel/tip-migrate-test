// LINT_TAG 75AC529FC086FCA17F4D7DB41E297B69211280BDBABA06F65F7767CC4F5945EF
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { FactoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryListRequestDTO.model';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})

export class FactoryToDispositionRelationQueryService {
    angularDataService: AngularDataService;

    constructor (angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getNcFactoryList(params: FactoryListRequestDTO) {
      return this.angularDataService.getNcFactoryList(params).pipe(
        map(response => response.body)
      );
    }
}