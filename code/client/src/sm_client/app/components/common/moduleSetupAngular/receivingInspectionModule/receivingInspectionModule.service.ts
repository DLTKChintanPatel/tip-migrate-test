import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from 'rxjs/operators';
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";
import { SaveTrainingManagementModuleDTO } from "src/sm_client/app/common/dataservice/dto/saveTrainingManagementModuleDTO.model";

@Injectable({
    providedIn: 'root',
})
export class ReceivingInspectionModuleService {

    constructor(private angularDataService: AngularDataService) {
    }

    getModuleSetupDataForRI(params: ModuleSetupRequestDTO) {
        return this.angularDataService.getModuleSetupDataForRI(params);
            .pipe(map(response => response.body));
    }

    saveOrUpdateReceivingInspectionModule(params) {
        return this.angularDataService.saveOrUpdateReceivingInspectionModule(params);
            .pipe(map(response => response.body));
    }
}