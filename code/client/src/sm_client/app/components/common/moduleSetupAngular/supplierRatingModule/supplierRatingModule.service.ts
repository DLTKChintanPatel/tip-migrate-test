import { Injectable } from "@angular/core";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { map } from 'rxjs/operators';
import { ModuleSetupRequestDTO } from "../../../../common/dataservice/dto/moduleSetupRequestDTO.model";
import { SaveSupplierRatingModuleDTO } from "../../../../common/dataservice/dto/saveSupplierRatingModuleDTO.model";

@Injectable({
    providedIn: 'root',
})
export class SupplierRatingModuleService {

    constructor(private angularDataService: AngularDataService) {
    }

    getModuleSetupData(params: ModuleSetupRequestDTO) {
        return this.angularDataService.getModuleSetupDataForSR(params)
            .pipe(map(response => response.body));
    }

    saveOrUpdateSupplierRatingModule(params: SaveSupplierRatingModuleDTO) {
        return this.angularDataService.saveOrUpdateSupplierRatingModule(params)
            .pipe(map(response => response.body));
    }
}