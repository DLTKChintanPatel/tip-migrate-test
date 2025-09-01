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
