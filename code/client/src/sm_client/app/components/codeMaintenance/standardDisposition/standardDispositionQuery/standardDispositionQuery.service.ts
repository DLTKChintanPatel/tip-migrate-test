'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { StandardDispositionListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/standardDispositionListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class StandardDispositionQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getStandardDispositionList( params: StandardDispositionListRequestDTO ) {
    return this.angularDataService.getStandardDispositionList(params);
  }
}
