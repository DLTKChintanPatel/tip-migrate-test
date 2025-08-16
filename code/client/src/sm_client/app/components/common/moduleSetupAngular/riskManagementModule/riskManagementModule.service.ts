import { Injectable } from "@angular/core";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { map } from 'rxjs/operators';
import { ModuleSetupRequestDTO } from "../../../../common/dataservice/dto/moduleSetupRequestDTO.model";
import { SaveTrainingManagementModuleDTO } from "../../../../common/dataservice/dto/saveTrainingManagementModuleDTO.model";

@Injectable({
    providedIn: 'root',
})
export class RiskManagementModuleService {

    constructor(private angularDataService: AngularDataService) {
    }

    getModuleSetupDataRSK(params: ModuleSetupRequestDTO) {
        return this.angularDataService.getModuleSetupDataForRSK(params)
            .pipe(map(response => response.body));
    }

    saveOrUpdateRiskManagementModule(params) {
        return this.angularDataService.saveOrUpdateRiskManagementModule(params)
            .pipe(map(response => response.body));
    }
}