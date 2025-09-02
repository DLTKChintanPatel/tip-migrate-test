'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { FindFormDispositionCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormDispositionCodeRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class DispositionCodeQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  findDispositionCodeList( params: FindFormDispositionCodeRequestDTO ) {
    return this.angularDataService.findDispositionCodeList(params);
  }
}
