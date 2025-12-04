'use strict';
import { Injectable } from '@angular/core';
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
