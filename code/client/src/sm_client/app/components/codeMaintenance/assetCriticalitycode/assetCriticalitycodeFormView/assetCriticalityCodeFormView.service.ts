'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GtToolCriticalityRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolCriticalityRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class AssetCriticalityCodeFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateAssetCriticality(params: GtToolCriticalityRequestDTO) {
        return this.angularDataService.saveUpdateAssetCriticality(params);
            .pipe(map(response => response.body));
    }

    listAssetCriticality(params: GtToolCriticalityRequestDTO) {
        return this.angularDataService.listAssetCriticality(params);
      }
}

