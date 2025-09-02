'use strict';

import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AssetInventoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/assetInventoryRequestDTO.model';
import {SupplierNameRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class AssetInventoryQueryService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    getAssetInventoryList(params: AssetInventoryRequestDTO) {
        return this.angularDataService.listAssetInventory(params).pipe(
          map(response => response.body)
        );
    }

    getSupplierName(param: SupplierNameRequestDTO) {
        return this.angularDataService.getSupplierName(param).pipe(
            map(response => response.body)
        );
    }

}
