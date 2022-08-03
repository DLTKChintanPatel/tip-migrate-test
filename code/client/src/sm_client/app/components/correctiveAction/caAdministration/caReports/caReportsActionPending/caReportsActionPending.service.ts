// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import DataService from 'src/sm_client/app/common/dataservice/dataService';

@Injectable({
  providedIn: 'root',
})

export class CaReportsActionPendingService {

  constructor(private dataService: DataService) {
    
  }

  getMRUList(mapName: string) {
    return this.dataService.getMRUList(mapName);
  }

  addMRUEntry(mapName: string, entry: string) {
    return this.dataService.addMRUEntry(mapName, entry);
  }


}
