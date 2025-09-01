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
