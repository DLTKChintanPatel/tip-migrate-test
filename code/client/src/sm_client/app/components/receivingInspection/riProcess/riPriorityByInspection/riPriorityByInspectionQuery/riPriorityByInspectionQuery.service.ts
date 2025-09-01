'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class RiPriorityByInspectionQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getRiPriorityByInspList(params) {
    return this.angularDataService.getRiPriorityByInspList(params).pipe(
      map(response => response.body)
    );
  }

  getSupplierName(params) {
    return this.angularDataService.getSupplierName(params).pipe(
      map(response => response.body)
    );
  }
}
