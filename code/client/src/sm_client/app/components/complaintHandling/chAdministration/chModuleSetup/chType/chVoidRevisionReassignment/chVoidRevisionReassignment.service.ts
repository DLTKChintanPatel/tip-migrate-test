// LINT_TAG 2FE04622B54548AA9D1BA212045E52B17C1B48A42A0CE0CD216A333C8E506BAC
'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})
export class ChVoidRevisionReassignmentService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
}
