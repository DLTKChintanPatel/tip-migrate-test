// LINT_TAG 25FBD15528837F9C52632A1EA4B6EC0560C248B2F54809F1450C415FA7B27AC6
'use strict';
import { Injectable } from '@angular/core';
import $log from 'hlog';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GtCalCriteriaSpecificCalibrationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationRequestDTO.model';
import { GtCalCriteriaSpecificCalibrationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationResponseDTO.model';

@Injectable({
    providedIn: 'root',
})

export class SpecificCalibrationQueryService {

    constructor (private angularDataService: AngularDataService) {

    }
}
