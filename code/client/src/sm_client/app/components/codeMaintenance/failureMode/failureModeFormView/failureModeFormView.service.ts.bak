'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import { FailureModeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/failureModeUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class FailureModeFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateFailureMode(params: FailureModeUpdateRequestDTO) {
        return this.angularDataService.saveUpdateFailureMode(params).pipe(
            map(response => response.body));
    }

}

