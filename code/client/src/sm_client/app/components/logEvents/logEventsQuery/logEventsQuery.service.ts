// LINT_TAG 922CC0CF65322685A27FE202ED6E33599C78C54BA721AC03DA338E52B912CD12
'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})

export class LogEventsQueryService {
    
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService){
        this.angularDataService = angularDataService;
    } 
}
