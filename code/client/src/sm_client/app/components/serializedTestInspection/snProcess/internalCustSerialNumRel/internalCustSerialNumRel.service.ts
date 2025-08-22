// LINT_TAG 5086FB56AD7F4011658FC77B592307F37BA12C2D4BDA3CDD6049B837B71495D4
'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {pwAdminRequestDTO} from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import {InternalCustSerialNumRelUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/internalCustSerialNumRelUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class InternalCustSerialNumRelService {
    constructor ( public angularDataService: AngularDataService) {}
    getSnPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getSnPwAdmin(params).pipe(
            map(response => response.body)
        );
    }

    updateInternalCustSerialNumRel(params: InternalCustSerialNumRelUpdateRequestDTO) {
        return this.angularDataService.updateInternalCustSerialNumRel(params).pipe(
            map(response => response.body)
        );
    }

}

