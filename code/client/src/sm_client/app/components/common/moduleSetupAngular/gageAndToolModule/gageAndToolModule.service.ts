import { Injectable } from "@angular/core";
import { map } from 'rxjs/operators';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})
export class GageAndToolModuleService{
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getModuleSetupDataForGT(params) {
        return this.angularDataService.getModuleSetupDataForGT(params);
            .pipe(map(response => response.body));
    }

    saveOrUpdateGageAndToolModule(params) {
        return this.angularDataService.saveOrUpdateGageAndToolModule(params);
            .pipe(map(response => response.body));
    }
}