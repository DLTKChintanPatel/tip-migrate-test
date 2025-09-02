'use strict';

import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ChBaseDTO } from "src/sm_client/app/common/dataservice/dto/chBaseDTO.model";
import { ValidationAssignToDataResponseDTO } from "src/sm_client/app/common/dataservice/dto/validationAssignToDataResponseDTO.model";

@Injectable({
    providedIn: 'root',
})

export class ChActivationService {
    constructor(public angularDataService: AngularDataService) {

    }

    validateAssignToData(params: ChBaseDTO, hideLoadPanel?: boolean): Observable<ValidationAssignToDataResponseDTO> {
        return this.angularDataService.validateAssignToData(params, hideLoadPanel);
            .pipe(map(response => response));
    }
}
