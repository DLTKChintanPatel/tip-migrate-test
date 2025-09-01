'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RecordLockQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockQueryRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class RecordLockQueryService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getRecordLockQueryResult(params: RecordLockQueryRequestDTO) {
        return this.angularDataService.getRecordLockQueryResult(params).pipe(
            map(response => response.body))
    }
}