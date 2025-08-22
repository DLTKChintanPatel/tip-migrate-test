// LINT_TAG 320120E0537524A2D8FEF14785D8535E4372958C050A12CA8B59AE20EFCFE534
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
})

export class RecordLockFormViewService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateRecordLock(params) {
        return this.angularDataService.saveOrUpdateRecordLock(params).pipe(
            map(response => response.body)
        );
    }
}
