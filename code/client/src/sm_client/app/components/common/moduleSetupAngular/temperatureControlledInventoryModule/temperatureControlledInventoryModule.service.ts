import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from 'rxjs/operators';
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";
import { TcmPwAdminResponseDTO } from "src/sm_client/app/common/dataservice/dto/tcmPwAdminResponseDTO.model";

@Injectable({
    providedIn: 'root',
})
export class TemperatureControlledInventoryModuleService {

    constructor(private angularDataService: AngularDataService) {
    }

    getModuleSetupData(params: ModuleSetupRequestDTO) {
        return this.angularDataService.getModuleSetupDataForTCM(params);
            .pipe(map(response => response.body));
    }

    saveOrUpdateTemperatureControlledInventoryModule(params: TcmPwAdminResponseDTO) {
        return this.angularDataService.saveOrUpdateTemperatureControlledInventoryModule(params);
            .pipe(map(response => response.body));
    }
}