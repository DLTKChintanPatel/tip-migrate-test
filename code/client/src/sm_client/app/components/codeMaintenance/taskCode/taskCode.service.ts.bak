'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TaskCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/taskCodeUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class TaskCodeService {

    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveUpdateTaskCode(params: TaskCodeUpdateRequestDTO) {
        return this.angularDataService.updateSaveTaskCode(params).pipe(
            map(response => response.body)
        )
    }

}
