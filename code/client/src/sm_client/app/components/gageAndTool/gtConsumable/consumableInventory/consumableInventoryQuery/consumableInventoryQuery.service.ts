// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GtInventoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtInventoryListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class ConsumableInventoryQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getConsumableInventoryList(params: GtInventoryListRequestDTO) {
    return this.angularDataService.getConsumableInventoryListCM(params).pipe(
      map(response => response.body)
    );
  }
}
