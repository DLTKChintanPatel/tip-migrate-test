import { Injectable } from "@angular/core";
import { map } from 'rxjs/operators';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})
export class InProcessInspectionModuleService{
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getModuleSetupDataForIP(params) {
        return this.angularDataService.getModuleSetupDataForIP(params);
            .pipe(map(response => response.body));
    }

    saveOrUpdateInProcessInspectionModule(params) {
        return this.angularDataService.saveOrUpdateInProcessInspectionModule(params);
            .pipe(map(response => response.body));
    }
}