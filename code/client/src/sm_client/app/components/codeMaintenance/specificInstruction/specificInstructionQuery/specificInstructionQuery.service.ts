// 'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
})
export class SpecificInstructionQueryService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getSpecificInstructionQueryResult(params) {
        return this.angularDataService.getSpecificInstructionQueryResult(params).pipe(map(response => response.body ));
    }

}
