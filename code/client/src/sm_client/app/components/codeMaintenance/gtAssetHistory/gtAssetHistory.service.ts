// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { GtMasterRequestDTO } from '../../../common/dataservice/dto/gtMasterRequestDTO.model';
import { SupplierNameRequestDTO } from '../../../common/dataservice/dto/supplierNameRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class GtAssetHistoryService {
  constructor(private angularDataService: AngularDataService) {}

  getMRUList(mapName: string) {
    return this.angularDataService.getMRUList(mapName);
  }

  addMRUEntry(mapName: string, entry: any) {
    return this.angularDataService.addMRUEntry(mapName, entry);
  }

  getGTMasterRecord(params: GtMasterRequestDTO) {
    return this.angularDataService.getGTMasterRecord(params)
      .pipe(map(response => response.body));
  }

  getSupplierName(params: SupplierNameRequestDTO) {
    return this.angularDataService.getSupplierName(params)
      .pipe(map(response => response.body));
  }
}
