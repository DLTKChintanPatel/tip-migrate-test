'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { RepairOrderUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/repairOrderUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class RepairOrderService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  saveUpdateRepairOrder(params: RepairOrderUpdateRequestDTO) {
    return this.angularDataService.saveUpdateRepairOrder(params);
      .pipe(map(response => response.body));
  }
}