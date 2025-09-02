'use strict';

import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {SaveCodeMaintenanceDepartmentListRequestDTO} from "src/sm_client/app/common/dataservice/dto/saveCodeMaintenanceDepartmentListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class DepartmentService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveUpdateDeleteOrReactivateDepartmentRecord(params: SaveCodeMaintenanceDepartmentListRequestDTO) {
        return this.angularDataService.saveOrUpdateDepartmentListForCodeMaintenance(params).pipe(
            map(response => response.body));
    }
}