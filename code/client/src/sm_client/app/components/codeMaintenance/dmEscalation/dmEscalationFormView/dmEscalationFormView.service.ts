'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { UpdateDmEscalationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/updateDmEscalationRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ValidationAssignToDataResponseDTO } from 'src/sm_client/app/common/dataservice/dto/validationAssignToDataResponseDTO.model';
import { Observable } from 'rxjs';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class DmEscalationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    updateRecord(params: UpdateDmEscalationRequestDTO) {
        return this.angularDataService.updateDmEscalationRecord(params).pipe(
            map(response => response.body)
        );
    }

    validateAssignToData(params: NcBaseDTO): Observable<ValidationAssignToDataResponseDTO> {
        return this.angularDataService.validateAssignToData(params);
            .pipe(map(response => response));
    }
}

