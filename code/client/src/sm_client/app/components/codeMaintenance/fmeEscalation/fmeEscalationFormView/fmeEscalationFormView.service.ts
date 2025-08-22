// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { SaveFmeEscalationDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveFmeEscalationDataRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class FmeEscalationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    validateAssignToData(params: NcBaseDTO) {
        return this.angularDataService.validateAssignToData(params);
    }

    saveFmeEscalationData(params: SaveFmeEscalationDataRequestDTO) {
        return this.angularDataService.saveFmeEscalationData(params).pipe(
            map(response => response.body)
        );
    }
}

