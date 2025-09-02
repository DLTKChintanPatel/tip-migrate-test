import { Injectable } from "@angular/core";
import { map } from 'rxjs/operators';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})
export class AdvProductQualityModuleService{
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getModuleSetupData(params) {
        return this.angularDataService.getModuleSetupDataForAPQ(params);
            .pipe(map(response => response.body));
    }

    saveOrUpdateAdvProductQualityModule(params) {
        return this.angularDataService.saveOrUpdateAdvProductQualityModule(params);
            .pipe(map(response => response.body));
    }
}