// LINT_TAG C7C80BB257E086827748831F52E9B403719BACB346E63567D598CBB446CD12A5
'use strict';

import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { GtMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { AssetRepairRequestDTO } from 'src/sm_client/app/common/dataservice/dto/assetRepairRequestDTO.model';
import { GtRepairCdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtRepairCdRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class AssetRepairFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    getGTMasterRecord(params: GtMasterRequestDTO) {
        return this.angularDataService.getGTMasterRecord(params).pipe(
            map(response => response.body)
        );
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoText(params).pipe(
            map(response => response.body)
        );
    }

    saveUpdateAssetRepair(params: AssetRepairRequestDTO) {
        return this.angularDataService.saveUpdateAssetRepair(params).pipe(
            map(response => response.body)
        );
    }

    getRepairCodeList(params: GtRepairCdRequestDTO) {
        return this.angularDataService.listRepair(params).pipe(
          map(response => response.body)
        );
      }

}
