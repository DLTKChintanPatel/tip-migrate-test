// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { InspectionLevelUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/domain/inspectionLevelUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class InspectionLevelFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateRecord(params: InspectionLevelUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateInspectionLevel(params).pipe(
            map(response => response.body)
        );
    }
}

