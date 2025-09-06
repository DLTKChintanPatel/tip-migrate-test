'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { FactoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class FactoryToOperationRelationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getNcFactoryList(params: FactoryListRequestDTO) {
    return this.angularDataService.getNcFactoryList(params).pipe(
      map(response => response.body)
    );
  }

}
