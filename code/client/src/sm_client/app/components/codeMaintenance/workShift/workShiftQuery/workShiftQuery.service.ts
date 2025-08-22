// LINT_TAG E959CF3963005F4E9A765CE4D6557E3EAE1E3D71E7975B5A43D5941BD1BB72E2
'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {WorkShiftListRequestDTO} from "src/sm_client/app/common/dataservice/dto/workShiftListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class WorkShiftQueryService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getWorkShiftList(params: WorkShiftListRequestDTO) {
        return this.angularDataService.getWorkShiftList(params).pipe(
            map(response => response.body));
    }
}