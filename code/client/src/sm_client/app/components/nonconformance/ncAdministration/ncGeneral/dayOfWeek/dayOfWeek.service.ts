// LINT_TAG 3E397F1022951EDD50ACF3FA85F64A7DE73C9DAEACC3E4B15C12771C15775545
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';

import { DayOfWeekRequestDTO } from '../../../../../common/dataservice/dto/dayOfWeekRequestDTO.model';
import { DeleteDayOfWeekRequestDTO } from '../../../../../common/dataservice/dto/deleteDayOfWeekRequestDTO.model';
import { SaveDayOfWeekRequestDTO } from '../../../../../common/dataservice/dto/saveDayOfWeekRequestDTO.model';


@Injectable({
    providedIn: 'root',
})

export class DayOfWeekService {
    angularDataService: AngularDataService;
    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getDayOfWeekData(params: DayOfWeekRequestDTO) {
        return this.angularDataService.getDayOfWeekData(params).pipe(
            map(response => response.body)
        );
    }

    deleteDayData(params: DeleteDayOfWeekRequestDTO) {
        return this.angularDataService.deleteDayData(params).pipe(
            map(response => response.body)
        );
    }

    saveDayData(params: SaveDayOfWeekRequestDTO) {
        return this.angularDataService.saveDayData(params).pipe(
            map(response => response.body)
        );
    }
}
