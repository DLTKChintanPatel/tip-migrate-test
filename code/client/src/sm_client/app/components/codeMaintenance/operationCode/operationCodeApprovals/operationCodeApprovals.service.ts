// LINT_TAG 61B5D4D3C0300A54F8A21CEE908BCBF633043B08188B9A61353BB664A271815E
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class OperationCodeApprovalsService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

}
