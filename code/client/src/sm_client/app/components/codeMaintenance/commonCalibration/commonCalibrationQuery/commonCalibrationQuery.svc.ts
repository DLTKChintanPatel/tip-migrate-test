'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { GtCommCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCritRequestDTO.model';
import { GtCommCritResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCritResponseDTO.model';

@Injectable({
    providedIn: 'root',
})
export class CommonCalibrationQueryService {
    constructor (public angularDataService: AngularDataService) {
    }

    getCommonCalibration(params: GtCommCritRequestDTO): Observable<GtCommCritResponseDTO> {
        return this.angularDataService.findCommonCriteriaList(params);
    }
}