'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { SaveCmEscalationDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveCmEscalationDataRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class CmEscalationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveCmEscalationData(params: SaveCmEscalationDataRequestDTO) {
        return this.angularDataService.saveCmEscalationData(params);
            .pipe(map(response => response.body));
    }

    validateAssignToData(params: NcBaseDTO) {
        return this.angularDataService.validateAssignToData(params);
    }
}

