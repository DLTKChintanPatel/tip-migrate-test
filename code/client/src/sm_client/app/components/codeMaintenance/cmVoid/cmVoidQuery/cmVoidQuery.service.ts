'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { CmVoidListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmVoidListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class CmVoidQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }
  runQuery(params: CmVoidListRequestDTO ) {
    return this.angularDataService.getCmVoidList(params).pipe(
        map(response => response.body)
      );
}
}
