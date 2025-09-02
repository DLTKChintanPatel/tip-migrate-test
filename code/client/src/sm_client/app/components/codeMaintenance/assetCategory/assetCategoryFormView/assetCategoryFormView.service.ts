'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GtCategoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCategoryRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class AssetCategoryFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateAssetCategory(params: GtCategoryRequestDTO) {
        return this.angularDataService.saveUpdateAssetCategory(params);
            .pipe(map(response => response.body));
    }
}

