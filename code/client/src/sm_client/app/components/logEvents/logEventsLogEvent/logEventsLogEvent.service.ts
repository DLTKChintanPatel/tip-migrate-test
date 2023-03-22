// LINT_TAG 1473617621AB3E614BF3F82CACF0D8C0B0B863944695C914F3BFF08291293A0A
'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";


@Injectable({
    providedIn: 'root',
})

export class LogEventsLogEventService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
}
