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