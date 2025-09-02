'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { SaveEscalationDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveEscalationDataRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class NcEscalationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveEscalationData(params: SaveEscalationDataRequestDTO) {
        return this.angularDataService.saveEscalationData(params);
            .pipe(map(response => response.body));
    }

    validateAssignToData(params: NcBaseDTO) {
        return this.angularDataService.validateAssignToData(params);
    }
}

