'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SupplierSiteCodesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierSiteCodesRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class GtAssetsCurrentlyInUseService {

  constructor(private angularDataService: AngularDataService) {}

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
