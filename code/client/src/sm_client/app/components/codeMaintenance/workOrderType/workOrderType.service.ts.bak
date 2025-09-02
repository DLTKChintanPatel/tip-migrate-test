'use strict';

import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {Injectable} from "@angular/core";
import {WorkOrderTypeUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/workOrderTypeUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class WorkOrderTypeService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveUpdateWorkOrderType(params: WorkOrderTypeUpdateRequestDTO) {
        return this.angularDataService.saveUpdateWorkOrderType(params).pipe(
            map(response => response.body));
    }
}