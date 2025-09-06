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