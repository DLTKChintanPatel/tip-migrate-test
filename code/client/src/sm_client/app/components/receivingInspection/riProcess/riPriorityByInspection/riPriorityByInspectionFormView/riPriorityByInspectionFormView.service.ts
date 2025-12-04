'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiRecordPriorityUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riRecordPriorityUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class RiPriorityByInspectionFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    updateRiRecordPriority(params: RiRecordPriorityUpdateRequestDTO) { 
        return this.angularDataService.updateRiRecordPriority(params).pipe(
            map(response => response.body)
        );
    }
}

