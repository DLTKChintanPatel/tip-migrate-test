'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApqTaskPlanListRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqTaskPlanListRequestDTO.model";

@Injectable({
    providedIn: "root"
})
export class ApqProcessingService {
    constructor ( private angularDataService: AngularDataService ) {
    }

    getApqTaskPlanList( params: ApqTaskPlanListRequestDTO ) {
        return this.angularDataService.getApqTaskPlanList( params ).pipe( map(result => result.body) );
    }
}
