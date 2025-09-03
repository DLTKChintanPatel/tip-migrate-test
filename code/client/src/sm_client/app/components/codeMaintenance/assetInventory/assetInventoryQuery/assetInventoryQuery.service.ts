// LINT_TAG BF329263B32117F9E6D12B13CB0537D8BD044857E282B8E2B22300654682EDF3
'use strict';

import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { AssetInventoryRequestDTO } from '../../../../common/dataservice/dto/assetInventoryRequestDTO.model';
import {SupplierNameRequestDTO} from "../../../../common/dataservice/dto/supplierNameRequestDTO.model";
import { Observable } from 'rxjs';
import { AssetInventoryResponseDTO } from 'src/sm_client/app/common/dataservice/dto/assetInventoryResponseDTO.model';

@Injectable({
    providedIn: 'root',
})

export class AssetInventoryQueryService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    getAssetInventoryList(params: AssetInventoryRequestDTO): Observable<AssetInventoryResponseDTO> {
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
