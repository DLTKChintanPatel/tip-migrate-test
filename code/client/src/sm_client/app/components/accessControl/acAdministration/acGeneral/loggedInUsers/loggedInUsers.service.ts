// LINT_TAG 2C749C9E1187DD7B1159A1BA226E9B621F3E556B8B7FDB66A4CC0EE68B3E4657
'use strict';
// import $log from 'hlog';
// import lodash from 'lodash';

import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})


export class LoggedInUsersService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
}
