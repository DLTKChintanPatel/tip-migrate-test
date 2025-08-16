import { Injectable } from "@angular/core";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { map } from 'rxjs/operators';
import { ModuleSetupRequestDTO } from "../../../../common/dataservice/dto/moduleSetupRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class ShopFloorExecutionModuleService {

    constructor(private angularDataService: AngularDataService) {}

    getModuleSetupDataForSFE(params: ModuleSetupRequestDTO) {
        return this.angularDataService.getModuleSetupDataForSFE(params)
            .pipe(map(response => response.body));
    }

    saveOrUpdateShopFloorExecutionModule(params) {
        return this.angularDataService.saveOrUpdateShopFloorExecutionModule(params)
            .pipe(map(response => response.body));
    }
}