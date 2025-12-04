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
