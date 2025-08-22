// LINT_TAG 1DEDD7B368331DA01D6DE405FAA9ADA45575EE2C7CA134A569AFEC131BC0EBF6
'use strict';

import { Injectable } from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
@Injectable({
    providedIn: 'root',
})
export class RiMaintenanceDateDetailService {
    constructor ( public angularDataService: AngularDataService) {}

    getRIIdent(params) {
        return this.angularDataService.getRIIdent(params).pipe(map(response => response.body));
    }

    saveRITransactList(params) {
        return this.angularDataService.saveRITransactList(params).pipe(map(response => response.body));
    }

    updateSaveSrReceiver(params) {
        return this.angularDataService.updateSaveSrReceiver(params).pipe(map(response => response.body));
    }

    saveRiComment(params) {
        return this.angularDataService.saveRiComment(params).pipe(map(response => response.body));
    }
}
