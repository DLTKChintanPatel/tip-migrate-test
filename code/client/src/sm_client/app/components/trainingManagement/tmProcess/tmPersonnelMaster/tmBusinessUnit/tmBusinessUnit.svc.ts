// LINT_TAG 11AF03B8C95A8AF4A136FFF055EC27026C3FF433226C319A050498A2A71F6535
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { WorkShiftListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workShiftListRequestDTO.model';
import { TmPersonnelJobListDTO } from 'src/sm_client/app/common/dataservice/dto/tmPersonnelJobListDTO.model';

@Injectable({
    providedIn: 'root',
})
export class TmBusinessUnitService {
    angularDataService: AngularDataService;

    constructor (angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getWorkShiftsForCodeMaintenance(request: WorkShiftListRequestDTO) {
        return this.angularDataService.getWorkShiftList(request).pipe(map(response => response.body));
    }

    saveOrUpdatePersonnelJobCode(request: TmPersonnelJobListDTO) {
        return this.angularDataService.saveOrUpdatePersonnelJobCode(request).pipe(map(response => response.body));
    }
}
