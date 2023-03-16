// LINT_TAG 1D249ECF3FFE6124E52A955C9C5120FC76DA79087E4A4D0EFCB329F27F4C00D9
'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root'
})

export class LogEventsViewEventService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService){
        this.angularDataService = angularDataService;
    }
}

