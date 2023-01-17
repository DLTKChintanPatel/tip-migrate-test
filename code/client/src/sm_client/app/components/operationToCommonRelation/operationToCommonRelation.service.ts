'use strict';

import {AngularDataService} from "../../common/dataservice/angularDataService.service";
import {Injectable} from "@angular/core";
@Injectable({
    providedIn: 'root',
})
export class OperationToCommonRelationService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

}

