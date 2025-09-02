import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from 'rxjs/operators';
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class ShopFloorExecutionModuleService {

    constructor(private angularDataService: AngularDataService) {}

    getModuleSetupDataForSFE(params: ModuleSetupRequestDTO) {
        return this.angularDataService.getModuleSetupDataForSFE(params);
            .pipe(map(response => response.body));
    }

    saveOrUpdateShopFloorExecutionModule(params) {
        return this.angularDataService.saveOrUpdateShopFloorExecutionModule(params);
            .pipe(map(response => response.body));
    }
}