// LINT_TAG 85952943B5E1BE6A4780AAF1AECBB945EB9E4A8CFD8ECC2B4A4BFBA2E009E8B8
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})

export class AssetInventoryService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }
}
