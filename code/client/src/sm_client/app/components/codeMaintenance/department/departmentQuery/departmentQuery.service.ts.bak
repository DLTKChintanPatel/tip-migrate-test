'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {CodeMaintenanceDepartmentListRequestDTO} from "src/sm_client/app/common/dataservice/dto/codeMaintenanceDepartmentListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class DepartmentQueryService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getDepartmentList(params: CodeMaintenanceDepartmentListRequestDTO) {
        return this.angularDataService.getDepartmentListForCodeMaintenance(params).pipe(
            map(response => response.body));
    }
}