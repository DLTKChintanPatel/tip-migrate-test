// LINT_TAG 3FB36BC4A339AF91EE1A927EE1FC1E700DCA98A20F9E9351F7FF1A1CB9D5989E
'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})
export class ChEscalationService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
}
