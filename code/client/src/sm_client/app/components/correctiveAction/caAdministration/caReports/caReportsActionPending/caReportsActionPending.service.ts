'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class CaReportsActionPendingService {

  constructor(private angularDataService: AngularDataService) {
    
  }

  getMRUList(mapName: string) {
    return this.angularDataService.getMRUList(mapName);
  }

  addMRUEntry(mapName: string, entry: string) {
    return this.angularDataService.addMRUEntry(mapName, entry);
  }

}
