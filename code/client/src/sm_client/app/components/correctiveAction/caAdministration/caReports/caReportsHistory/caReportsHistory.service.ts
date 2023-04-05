// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {AngularDataService} from "../../../../../common/dataservice/angularDataService.service";

@Injectable({
  providedIn: 'root',
})

export class CaReportsHistoryService {
  constructor(private angularDataService: AngularDataService, private angularDataService: AngularDataService) {}

  getMRUList(mapName: string) {
    return this.angularDataService.getMRUList(mapName);
  }

  addMRUEntry(mapName: string, entry: any) {
    return this.angularDataService.addMRUEntry(mapName, entry);
  }
}
