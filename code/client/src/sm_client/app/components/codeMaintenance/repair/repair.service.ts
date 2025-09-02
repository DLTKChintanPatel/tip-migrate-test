'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GtRepairCdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtRepairCdRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class RepairService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }
  deleteRepair(params: GtRepairCdRequestDTO) {
    return this.angularDataService.deleteRepair(params);
      .pipe(map(response => response.body));
  }

}
