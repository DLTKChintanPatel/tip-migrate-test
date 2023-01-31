// LINT_TAG FDDEB4F0BF8308AD1AFB97B5482B6E4396498AC43360CEE943C395138EBBF6B5
'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})
export class ChGeneralCodeUsageService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
}
