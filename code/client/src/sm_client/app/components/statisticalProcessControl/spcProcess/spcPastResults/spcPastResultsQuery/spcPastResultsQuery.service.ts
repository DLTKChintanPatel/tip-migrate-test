// LINT_TAG 9F113B1506D504252D3EBAB52484CFD45C1D2E0AF590E2E7CA60D5EB9B4E9CB0
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})
export class SpcPastResultsQueryService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    listSpcSubgroups(params) {
        return this.angularDataService.listSpcSubgroups(params).pipe(map(response => response.body ));
    }

    listSpcPoints(params) {
        return this.angularDataService.listSpcPoints(params).pipe(map(response => response.body ));
    }

}

