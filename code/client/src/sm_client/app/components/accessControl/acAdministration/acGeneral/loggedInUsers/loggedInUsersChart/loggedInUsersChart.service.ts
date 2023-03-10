// LINT_TAG A3B85D3A425798B1B6B884F1B27EDB61713B6D5BB532170391DA33B7E65FA3B8
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';


@Injectable({
    providedIn: 'root',
})

export class LoggedInUsersChartService {
    
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getLoggedInUsersHist(params) {
        return this.angularDataService.getLoggedInUsersHist(params).pipe(
            map(response => response.body)
        );
    }

    
}