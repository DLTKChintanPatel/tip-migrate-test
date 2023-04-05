// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SupplierSiteCodesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierSiteCodesRequestDTO.model';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class GtAssetsCurrentlyInUseService {

  constructor(private angularDataService: AngularDataService, private angularDataService: AngularDataService) {}

  getMRUList(mapName: string) {
    return this.angularDataService.getMRUList(mapName);
  }

  addMRUEntry(mapName: string, entry: string) {
    return this.angularDataService.addMRUEntry(mapName, entry);
  }

  getSupplierSiteCodes(params: SupplierSiteCodesRequestDTO) {
    return this.angularDataService.getSupplierSiteCodes(params).pipe(
      map(response => response.body)
    );
  }

}
