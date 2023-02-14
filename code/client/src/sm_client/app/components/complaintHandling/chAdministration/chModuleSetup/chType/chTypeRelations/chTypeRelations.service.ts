// LINT_TAG 23A5860138A87A5F7D1379045F71054A4DE83390AAB78ED0B35B7BD18CDA7C87
'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})
export class CaTypeRelationsService {
    constructor(public angularDataService: AngularDataService) {
    }
}
