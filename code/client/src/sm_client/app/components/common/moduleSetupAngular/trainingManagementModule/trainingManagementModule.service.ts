import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from 'rxjs/operators';
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";
import { SaveTrainingManagementModuleDTO } from "src/sm_client/app/common/dataservice/dto/saveTrainingManagementModuleDTO.model";

@Injectable({
    providedIn: 'root',
})
export class TrainingManagementModuleService {

    constructor(private angularDataService: AngularDataService) {
    }

    getModuleSetupData(params: ModuleSetupRequestDTO) {
        return this.angularDataService.getModuleSetupDataForTM(params);
            .pipe(map(response => response.body));
    }

    saveOrUpdateTrainingManagementModule(params: SaveTrainingManagementModuleDTO) {
        return this.angularDataService.saveOrUpdateTrainingManagementModule(params);
            .pipe(map(response => response.body));
    }
}