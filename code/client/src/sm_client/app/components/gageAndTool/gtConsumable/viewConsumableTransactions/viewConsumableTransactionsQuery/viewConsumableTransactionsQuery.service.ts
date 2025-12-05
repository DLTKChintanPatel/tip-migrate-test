'use strict';
import { map } from 'rxjs/operators'
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class ViewConsumableTransactionsQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getViewConsumableTransactionsList(params) {
    return this.angularDataService.getViewConsumableTransactionsList(params).pipe(
      map(response => response.body)
    );
  }

}
