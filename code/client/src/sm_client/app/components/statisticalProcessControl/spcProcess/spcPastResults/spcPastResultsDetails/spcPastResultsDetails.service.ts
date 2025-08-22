// LINT_TAG C8C147E5C080BA240CAD34393A9EC820E622F2DB0BBEFFBF0CD5D05458F158D
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})
export class SpcPastResultsDetailsService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getSpcSetup(params) {
        return this.angularDataService.getSpcSetup(params).pipe(map(response => response.body ));
    }

    listSpcSubgroups(params) {
        return this.angularDataService.listSpcSubgroups(params).pipe(map(response => response.body ));
    }

    listSpcPoints(params) {
        return this.angularDataService.listSpcPoints(params).pipe(map(response => response.body ));
    }

}

