'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { NcBaseDTO } from '../../../../../../common/dataservice/dto/ncBaseDTO.model';
import { SaveEscalationDataRequestDTO } from '../../../../../../common/dataservice/dto/saveEscalationDataRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class NcEscalationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveEscalationData(params: SaveEscalationDataRequestDTO) {
        return this.angularDataService.saveEscalationData(params)
            .pipe(map(response => response.body));
    }

    validateAssignToData(params: NcBaseDTO) {
        return this.angularDataService.validateAssignToData(params);
    }
}

