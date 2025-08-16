import { Injectable } from "@angular/core";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { map } from 'rxjs/operators';
import { ModuleSetupRequestDTO } from "../../../../common/dataservice/dto/moduleSetupRequestDTO.model";
import { SaveTrainingManagementModuleDTO } from "../../../../common/dataservice/dto/saveTrainingManagementModuleDTO.model";

@Injectable({
    providedIn: 'root',
})
export class ReceivingInspectionModuleService {

    constructor(private angularDataService: AngularDataService) {
    }

    getModuleSetupDataForRI(params: ModuleSetupRequestDTO) {
        return this.angularDataService.getModuleSetupDataForRI(params)
            .pipe(map(response => response.body));
    }

    saveOrUpdateReceivingInspectionModule(params) {
        return this.angularDataService.saveOrUpdateReceivingInspectionModule(params)
            .pipe(map(response => response.body));
    }
}