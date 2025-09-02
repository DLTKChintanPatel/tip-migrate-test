'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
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
