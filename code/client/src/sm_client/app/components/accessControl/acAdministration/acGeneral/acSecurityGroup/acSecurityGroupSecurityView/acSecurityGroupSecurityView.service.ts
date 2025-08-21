// LINT_TAG A7B0E01EB12A58610EC9382A20649DE5CACDFD1934A330D2BCA940BE6BA0F3A6
'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
@Injectable({
    providedIn: 'root',
})
export class AcSecurityGroupSecurityViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
}

