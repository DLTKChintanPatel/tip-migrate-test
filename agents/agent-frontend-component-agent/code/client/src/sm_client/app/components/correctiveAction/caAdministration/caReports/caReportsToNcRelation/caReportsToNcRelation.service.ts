// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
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
