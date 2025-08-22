// LINT_TAG 330B8B3D48FFAAB8D9B041E95F9B1EFAF1B28B229BAB23B789D46A9BC7F57C72
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { TaskCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/taskCodeListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class TaskCodeQueryService {

    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getTaskCodeList(params: TaskCodeListRequestDTO) {
        return this.angularDataService.getTaskCodeList(params).pipe(
            map(response => response.body)
        )
    }

}
