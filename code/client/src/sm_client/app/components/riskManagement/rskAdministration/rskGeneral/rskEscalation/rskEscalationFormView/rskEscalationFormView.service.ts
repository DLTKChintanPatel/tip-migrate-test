'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SaveRskEscalationDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveRskEscalationDataRequestDTO.model';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class RskEscalationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveRskEscalationData(params: SaveRskEscalationDataRequestDTO) {
        return this.angularDataService.saveRskEscalationData(params).pipe(
            map(response => response.body)
        );
    }

    validateAssignToData(params: NcBaseDTO) {
        return this.angularDataService.validateAssignToData(params);
    }
}

