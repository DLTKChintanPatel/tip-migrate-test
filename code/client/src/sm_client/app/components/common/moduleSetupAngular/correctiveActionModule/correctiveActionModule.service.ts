import { Injectable } from "@angular/core";
import { map } from 'rxjs/operators';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})
export class  CorrectiveActionModuleService{
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getModuleSetupDataForCA(params) {
        console.log(params);
        return this.angularDataService.getModuleSetupDataForCA(params);
            .pipe(map(response => response.body));
    }

    saveOrUpdateCorrectiveActionModule(params) {
        return this.angularDataService.saveOrUpdateCorrectiveActionModule(params);
            .pipe(map(response => response.body));
    }
}