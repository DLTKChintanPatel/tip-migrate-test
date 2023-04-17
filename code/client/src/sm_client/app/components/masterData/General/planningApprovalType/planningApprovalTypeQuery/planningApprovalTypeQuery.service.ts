// LINT_TAG 82A07327231E3BC25DFECB3F755087DA5F3D1705136AD5A967E8DEC91ADF817F
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: "root"
})
export class PlanningApprovalTypeQueryService {
    angularDataService: AngularDataService;
    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getPlanningApprovalTypeList(params) {
        return this.angularDataService.getPlanningApprovalTypeList(params).pipe(
            map(r => r.body)
        );
    }
}
