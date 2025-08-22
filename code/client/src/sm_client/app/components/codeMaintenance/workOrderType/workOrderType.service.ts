// LINT_TAG BD8F1E6198C7C42C3567BEECA085AC33A23FB1A5190B2E49378744A487E50DFD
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