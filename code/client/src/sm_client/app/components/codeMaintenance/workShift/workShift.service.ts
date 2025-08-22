// LINT_TAG 847BBD99312502872D5636648F94D0F3691783FA7C68A8CD147274E38AA50C7E
'use strict';

import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {WorkShiftUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/workShiftUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class WorkShiftService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    deleteOrReactivateWorkShiftRecord(params: WorkShiftUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateWorkShiftForCodeMaintenance(params).pipe(
            map(response => response.body));
    }
}