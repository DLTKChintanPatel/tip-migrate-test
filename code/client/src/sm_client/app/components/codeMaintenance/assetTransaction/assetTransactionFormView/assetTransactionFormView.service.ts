// LINT_TAG 41702B4ABAFEBA6D868316117509E17327A13E7D97C1C52DE7F2DE6B59DD473B
'use strict';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})
export class AssetTransactionFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

}

