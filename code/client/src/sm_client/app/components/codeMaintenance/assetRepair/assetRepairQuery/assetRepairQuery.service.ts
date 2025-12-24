'use strict';

import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AssetRepairRequestDTO } from 'src/sm_client/app/common/dataservice/dto/assetRepairRequestDTO.model';
import { GtMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class AssetRepairQueryService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    getAssetRepairList(params: AssetRepairRequestDTO) {
      return this.angularDataService.listAssetRepair(params).pipe(
        map(response => response.body)
      );
    }

    getGTMasterRecord(params: GtMasterRequestDTO) {
      return this.angularDataService.getGTMasterRecord(params).pipe(
        map(response => response.body)
      );
    }
}
