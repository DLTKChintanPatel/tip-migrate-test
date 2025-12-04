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
