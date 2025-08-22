// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {AssetStatusRequestDTO} from "src/sm_client/app/common/dataservice/dto/assetStatusRequestDTO.model";
import {map} from "rxjs/operators";

@Injectable({
    providedIn: 'root',
})
  
export class AssetStatusFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateAssetStatus(params: AssetStatusRequestDTO) {
        return this.angularDataService.saveUpdateAssetStatus(params)
            .pipe(map(response => response.body));
    }
}

