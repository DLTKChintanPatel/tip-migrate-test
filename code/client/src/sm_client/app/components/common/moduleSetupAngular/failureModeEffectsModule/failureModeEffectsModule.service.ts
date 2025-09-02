import { Injectable } from "@angular/core";
import { map } from 'rxjs/operators';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})
export class FailureModeEffectsModuleService{
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getModuleSetupDataForFME(params) {
        return this.angularDataService.getModuleSetupDataForFME(params);
            .pipe(map(response => response.body));
    }

    saveOrUpdateFailureModeEffectsModule(params) {
        return this.angularDataService.saveOrUpdateFailureModeEffectsModule(params);
            .pipe(map(response => response.body));
    }
}