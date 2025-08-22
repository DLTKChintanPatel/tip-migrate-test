// LINT_TAG 147BF0D074E1B955EC4C0ECC185619A0737BC4B0426D4F58BEB68023E5F0F2E2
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