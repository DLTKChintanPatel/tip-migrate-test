'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { SaveRecordLockRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveRecordLockRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class RecordLockService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    deleteRecordLock(params: SaveRecordLockRequestDTO) {
        return this.angularDataService.deleteRecordLock(params).pipe(
            map(response => response.body)
        );
    }
}
