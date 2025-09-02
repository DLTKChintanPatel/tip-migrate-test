import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from 'rxjs/operators';
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";
import { SaveStatisticalProcessControlModuleDTO } from "src/sm_client/app/common/dataservice/dto/saveStatisticalProcessControlModuleDTO.model";

@Injectable({
    providedIn: 'root',
})
export class StatisticalProcessControlModuleService {

    constructor(private angularDataService: AngularDataService) {
    }

    getModuleSetupData(params: ModuleSetupRequestDTO) {
        return this.angularDataService.getModuleSetupDataForSPC(params);
            .pipe(map(response => response.body));
    }

    saveOrUpdateStatisticalProcessControlModule(params: SaveStatisticalProcessControlModuleDTO) {
        return this.angularDataService.saveOrUpdateStatisticalProcessControlModule(params);
            .pipe(map(response => response.body));
    }
}