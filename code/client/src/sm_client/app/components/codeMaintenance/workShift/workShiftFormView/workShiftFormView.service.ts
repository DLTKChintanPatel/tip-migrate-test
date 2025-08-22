// LINT_TAG E959CF3963005F4E9A765CE4D6557E3EAE1E3D71E7975B5A43D5941BD1BB72E2
'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {WorkShiftUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/workShiftUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class WorkShiftFormViewService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateRecord(params: WorkShiftUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateWorkShiftForCodeMaintenance(params).pipe(
            map(response => response.body));
    }
}