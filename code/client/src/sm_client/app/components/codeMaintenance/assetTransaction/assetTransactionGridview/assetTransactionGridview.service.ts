// LINT_TAG 7B8EEFF44DB4AB8FC5981489352E08D66C92B2A80BA36C208DC7F9611EEE500
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})
export class AssetTransactionGridviewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    queryGtAssetTrans(params) {
        return this.angularDataService.queryGtAssetTrans( params ).pipe(map(response => response.body ));
    }

}
