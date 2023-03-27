// LINT_TAG 880BFBC631969135FE0F499DF6CA7900185E598AE848B547912FF75C724DA69C
'use strict';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GtCalCriteriaSpecificCalibrationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationRequestDTO.model';
import { GtCalCriteriaSpecificCalibrationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationResponseDTO.model';

@Injectable({
    providedIn: 'root'
})
export class SpecificCalibrationService {
    constructor(private andgularDataService: AngularDataService) {
    }

    getSpecificCalibrationList(params: GtCalCriteriaSpecificCalibrationRequestDTO): Observable<GtCalCriteriaSpecificCalibrationResponseDTO> {
        return this.andgularDataService.getSpecificCalibrationList(params)
            .pipe(map(data => data.body));
    }

    SaveOrUpdateSpecificCalibration(params: GtCalCriteriaSpecificCalibrationRequestDTO): Observable<GtCalCriteriaSpecificCalibrationResponseDTO> {
        return this.andgularDataService.SaveOrUpdateSpecificCalibration(params)
            .pipe(map(data => data.body));
    }

    deleteSpecificCalibration(params: GtCalCriteriaSpecificCalibrationRequestDTO): Observable<GtCalCriteriaSpecificCalibrationResponseDTO> {
        return this.andgularDataService.deleteSpecificCalibration(params)
            .pipe(map(data => data.body));
    }
}
