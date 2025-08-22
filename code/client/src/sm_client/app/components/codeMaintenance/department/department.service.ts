// LINT_TAG D30CD1EA08A56015E26E56BF78A667DE86E66B20D8E7A40AF03CEFA1EEA1F856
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