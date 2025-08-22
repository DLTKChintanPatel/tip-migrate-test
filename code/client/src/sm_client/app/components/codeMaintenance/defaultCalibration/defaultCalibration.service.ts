import { GtCalCriteriaSpecificCalibrationRequestDTO } from './src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationRequestDTO.model';
import { Injectable } from "@angular/core";
import { Observable } from 'rxjs';
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GtCalCriteriaSpecificCalibrationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationResponseDTO.model';

@Injectable({
    providedIn: "root",
})
export class DefaultCalibrationService {
    constructor(private angularDataService: AngularDataService) {}

    saveOrUpdateDefaultCalibration(params: GtCalCriteriaSpecificCalibrationRequestDTO): Observable<GtCalCriteriaSpecificCalibrationResponseDTO> {
        return this.angularDataService.saveOrUpdateDefaultCalibration(params).pipe(map(result => result.body));
    }
}
