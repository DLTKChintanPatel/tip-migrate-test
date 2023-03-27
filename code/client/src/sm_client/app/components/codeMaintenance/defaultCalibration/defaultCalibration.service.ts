import { GtCalCriteriaSpecificCalibrationRequestDTO } from './../../../common/dataservice/dto/gtCalCriteriaSpecificCalibrationRequestDTO.model';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: "root",
})
export class DefaultCalibrationService {
    constructor(private angularDataService: AngularDataService) {}

    saveOrUpdateDefaultCalibration(params: GtCalCriteriaSpecificCalibrationRequestDTO) {
        return this.angularDataService.saveOrUpdateDefaultCalibration(params).pipe(map(result => result.body));
    }
}
