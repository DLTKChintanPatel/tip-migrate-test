import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseDTO } from "src/sm_client/app/common/dataservice/dto/baseDTO.model";
import { CopyGtCalCritsRequestDTO } from "src/sm_client/app/common/dataservice/dto/copyGtCalCritsRequestDTO.model";
import { ExistingCriteriaRequestDTO } from "src/sm_client/app/common/dataservice/dto/existingCriteriaRequestDTO.model";
import { ExistingCriteriaResponseDTO } from "src/sm_client/app/common/dataservice/dto/existingCriteriaResponseDTO.model";
import { GtCalCriteriaSpecificCalibrationRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationRequestDTO.model";
import { GtCalCriteriaSpecificCalibrationResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationResponseDTO.model";

@Injectable({
    providedIn: 'root',
})
export class SpecificCalibrationCopyWizardModalService {
    constructor(private angularDataService: AngularDataService) {

    }

    existingCriteriaList(params: ExistingCriteriaRequestDTO): Observable<ExistingCriteriaResponseDTO> {
        return this.angularDataService.existingCriteriaList(params);
            .pipe(map(response => response.body));
    }

    getSpecificCalibrationList(params: GtCalCriteriaSpecificCalibrationRequestDTO): Observable<GtCalCriteriaSpecificCalibrationResponseDTO> {
        return this.angularDataService.getSpecificCalibrationList(params)
            .pipe(map(response => response.body));
    }

    validateGtCritsFromCopyWiz(params: CopyGtCalCritsRequestDTO): Observable<CopyGtCalCritsRequestDTO> {
        return this.angularDataService.validateGtCritsFromCopyWiz(params);
            .pipe(map(response => response.body));
    }

    createMultipleGtCriteriaFromCopyWiz(params: CopyGtCalCritsRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.createMultipleGtCriteriaFromCopyWiz(params);
            .pipe(map(response => response.body));
    }
}