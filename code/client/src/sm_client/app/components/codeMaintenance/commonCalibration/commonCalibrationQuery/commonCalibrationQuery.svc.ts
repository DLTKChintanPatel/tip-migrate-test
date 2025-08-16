'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { GtCommCritRequestDTO } from '../../../../common/dataservice/dto/gtCommCritRequestDTO.model';
import { GtCommCritResponseDTO } from '../../../../common/dataservice/dto/gtCommCritResponseDTO.model';

@Injectable({
    providedIn: 'root',
})
export class CommonCalibrationQueryService {
    constructor (public angularDataService: AngularDataService) {
    }
}