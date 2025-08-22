// LINT_TAG 9463CF745D47423629BFA9967B0945E607BAE0F3C50F36A1A11E063D52363FC
'use strict';

import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {ProgramCodeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/programCodeListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class ProgramCodeQueryService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getProgramCodeList(params: ProgramCodeListRequestDTO) {
        return this.angularDataService.getProgramCodeList(params).pipe(
            map(response => response.body));
    }
}