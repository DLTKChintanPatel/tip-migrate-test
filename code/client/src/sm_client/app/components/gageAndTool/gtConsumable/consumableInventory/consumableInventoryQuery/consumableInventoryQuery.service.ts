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
