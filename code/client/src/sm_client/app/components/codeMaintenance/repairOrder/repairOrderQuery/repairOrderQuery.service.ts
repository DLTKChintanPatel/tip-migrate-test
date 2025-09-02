'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { RepairOrderListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/repairOrderListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class RepairOrderQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getRepairOrderList(params: RepairOrderListRequestDTO) {
    return this.angularDataService.getRepairOrderList(params);
      .pipe(map(response => response.body));
  }
}
