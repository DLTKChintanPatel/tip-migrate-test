// LINT_TAG 11AF03B8C95A8AF4A136FFF055EC27026C3FF433226C319A050498A2A71F6535
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class PersonnelMasterService {
    angularDataService: AngularDataService;

    constructor (angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
}
