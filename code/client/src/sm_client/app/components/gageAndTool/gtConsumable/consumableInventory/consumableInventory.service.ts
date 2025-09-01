'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class ConsumableInventoryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  saveOrUpdateConsumableInventory(params) {
    return this.angularDataService.saveOrUpdateConsumableInventory(params).pipe(
      map(response => response.body)
    );
  }
}
