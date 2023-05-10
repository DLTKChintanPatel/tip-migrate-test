// LINT_TAG 915168851248F6E138664D668BCE8E183E51249736F1EA245F58716891CF7904
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: "root"
})
export class PlanningApprovalTypeService {
    constructor ( private angularDataService: AngularDataService ) {
    }

    deleteOrReactivateApprovalType(params){
        return this.angularDataService.deleteOrReactivateGPlanningApprovalType(params).pipe(
            map(r => r.body)
        );
    }
}
