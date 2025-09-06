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
