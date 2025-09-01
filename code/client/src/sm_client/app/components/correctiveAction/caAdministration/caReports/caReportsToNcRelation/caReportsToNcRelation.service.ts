'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
@Injectable({
  providedIn: 'root',
})

export class CaReportsToNcRelationService {
  constructor(private angularDataService: AngularDataService) {}

  getMRUList(fieldName: string) {
    return this.angularDataService.getMRUList(fieldName);
  }

  addMRUEntry(fieldName: string, fieldValue: string) {
    return this.angularDataService.addMRUEntry(fieldName, fieldValue);
  }
}
