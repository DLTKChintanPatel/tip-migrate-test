// LINT_TAG 619FC2CCFC22D56BDA4126896896DDA10B3E3717238E9B0041C236B3D4B9C71A
'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from "rxjs/operators";

@Injectable({
    providedIn: 'root',
})
export class AcSecurityGroupQueryService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getSecurityGroupQueryResult(params) {
        return this.angularDataService.getSecurityGroupQueryResult(params).pipe(map(response => response.body ));
    }

}
