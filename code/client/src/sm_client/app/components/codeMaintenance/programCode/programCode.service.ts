// LINT_TAG 84811A5BD6B4872DD94A99618200D393BDE411B63709175D8B64B51CE8B26359
'use strict';

import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {ProgramCodeUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/programCodeUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class ProgramCodeService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveUpdateProgramCode(params: ProgramCodeUpdateRequestDTO) {
        return this.angularDataService.saveUpdateProgramCode(params).pipe(
            map(response => response.body));
    }
}