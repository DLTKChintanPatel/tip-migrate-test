import { Injectable } from "@angular/core";
import { map } from 'rxjs/operators';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})

export class NonConformanceModuleService{
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getModuleSetupDataForNC(params) {
        return this.angularDataService.getModuleSetupDataForNC(params);
            .pipe(map(response => response.body));
    }

    saveOrUpdateNonConformanceModule(params) {
        return this.angularDataService.saveOrUpdateNonConformanceModule(params)
            .pipe(map(response => response.body));
    }
}