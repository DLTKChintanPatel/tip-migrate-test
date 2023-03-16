// LINT_TAG 863D97F804B38F2E7E1F545A1EB211E7A5CF7E92967B7D4B567A158D4CDA4866
'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})

export class LogEventsService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService){
        this.angularDataService = angularDataService;
    }
}

