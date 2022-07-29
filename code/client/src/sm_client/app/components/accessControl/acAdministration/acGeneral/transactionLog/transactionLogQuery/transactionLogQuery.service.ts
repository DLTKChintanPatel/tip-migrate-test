// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { GTransactLogRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTransactLogRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class TransactionLogQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getGTransactLog(params: GTransactLogRequestDTO) {
    return this.angularDataService.getGTransactLog(params).pipe(
      map(response => response.body)
    );
}

}
