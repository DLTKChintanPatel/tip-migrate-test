'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { WorkCenterUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/workCenterUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})  
export class WorkCenterFormViewService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveUpdateWorkCenter(params: WorkCenterUpdateRequestDTO) {
        return this.angularDataService.saveUpdateWorkCenter(params).pipe(
          map(response => response.body)
        );
    }
}