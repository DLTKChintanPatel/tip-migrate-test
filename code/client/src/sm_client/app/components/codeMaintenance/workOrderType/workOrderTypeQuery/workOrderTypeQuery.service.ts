// LINT_TAG 238FC810C94F99F041E402211CFAB124FDE62B789D90AE81FBD62FE45F7109BF
'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {WorkOrderTypeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/workOrderTypeListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class WorkOrderTypeQueryService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getWorkOrderTypeList(params: WorkOrderTypeListRequestDTO) {
        return this.angularDataService.getWorkOrderTypeList(params).pipe(
            map(response => response.body));
    }
}