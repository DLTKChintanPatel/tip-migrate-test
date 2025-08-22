// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiPriorityUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riPriorityUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class RiPriorityByPoLineNumberFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateRiPriority(params: RiPriorityUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateRiPriority(params).pipe(
            map(response => response.body)
        );
    }

    updateRiRecordsPriority(params: RiPriorityUpdateRequestDTO) {
        return this.angularDataService.updateRiRecordsPriority(params).pipe(
            map(response => response.body)
        );
    }
}

