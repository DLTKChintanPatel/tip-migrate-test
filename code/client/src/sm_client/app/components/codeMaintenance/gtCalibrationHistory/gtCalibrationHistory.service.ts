// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';

@Injectable({
  providedIn: 'root',
})

export class GtCalibrationHistoryService {
  constructor(private angularDataService: AngularDataService, private dataService: DataService) {}

  getMRUList(mapName: string) {
    return this.dataService.getMRUList(mapName);
  }

  addMRUEntry(mapName: string, entry: any) {
    return this.dataService.addMRUEntry(mapName, entry);
  }
}
