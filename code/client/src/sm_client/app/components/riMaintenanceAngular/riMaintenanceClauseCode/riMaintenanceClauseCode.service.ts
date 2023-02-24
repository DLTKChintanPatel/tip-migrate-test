// LINT_TAG C200C1E527DAB534A39AA63208194F8887932D363845420030D1D6E34A4C5C99
'use strict';
import { Injectable } from '@angular/core';
import $log from 'hlog';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
@Injectable({
    providedIn: 'root',
})
export class RiMaintenanceClauseCodeService {
    constructor (public angularDataService: AngularDataService) {}
}


