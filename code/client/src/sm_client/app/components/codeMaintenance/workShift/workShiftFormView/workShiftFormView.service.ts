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