'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GtToolClassRequestDTO } from 'src/sm_client/app/common/dataservice/dto/GtToolClassRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class AssetClassificationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateAssetClassification(params: GtToolClassRequestDTO) {
        return this.angularDataService.saveUpdateAssetClassification(params)
            .pipe(map(response => response.body));
    }
}

