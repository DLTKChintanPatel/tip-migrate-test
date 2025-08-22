// LINT_TAG 45E386B0837700CEDA2395BC69EE934D770900384B4A73082E81E0A58F787D1E
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AssetRepairRequestDTO } from 'src/sm_client/app/common/dataservice/dto/assetRepairRequestDTO.model';
import { GtTypeGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTypeGetRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class AssetRepairService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    saveUpdateAssetRepair(params: AssetRepairRequestDTO) {
      return this.angularDataService.saveUpdateAssetRepair(params).pipe(
          map(response => response.body)
      );
    }

    getGtType(params: GtTypeGetRequestDTO) {
      return this.angularDataService.getGtType(params).pipe(
        map(response => response.body)
      );
    }
}

