// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { FmeVoidDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeVoidDataRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class FmeVoidQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  runQuery(params: FmeVoidDataRequestDTO) {
    return this.angularDataService.getFmeVoidList(params).pipe(
        map(response => response.body)
    );
}

}
