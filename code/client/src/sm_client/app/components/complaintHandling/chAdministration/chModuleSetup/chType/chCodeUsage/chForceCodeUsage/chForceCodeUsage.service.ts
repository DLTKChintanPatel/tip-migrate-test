// LINT_TAG 78BF316789D3FDF4A05F9A5C06AA9D49098FD748ACFFC5BCED1B2D3F3F8949A1
'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})
export class ChForceCodeUsageService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
}
