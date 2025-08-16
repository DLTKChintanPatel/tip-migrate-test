'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { NcBaseDTO } from '../../../common/dataservice/dto/ncBaseDTO.model';
import { RskTaskPlanListRequestDTO } from '../../../common/dataservice/dto/rskTaskPlanListRequestDTO.model';
import { RskTaskPlanListResponseDTO } from '../../../common/dataservice/dto/rskTaskPlanListResponseDTO.model';
import { ValidationAssignToDataResponseDTO } from '../../../common/dataservice/dto/validationAssignToDataResponseDTO.model';

@Injectable({
    providedIn: 'root',
})
export class RskProcessingService {
    constructor(public angularDataService: AngularDataService) {}

    getRskTaskPlanList(params: RskTaskPlanListRequestDTO): Observable<RskTaskPlanListResponseDTO> {
        return this.angularDataService.getRskTaskPlanList(params).pipe(map(response => response.body));
    }

    validateAssignToData(params: NcBaseDTO): Observable<ValidationAssignToDataResponseDTO> {
        return this.angularDataService.validateAssignToData(params);
    }
}