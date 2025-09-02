import { Injectable } from "@angular/core";
import { map } from 'rxjs/operators';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})

export class SerialNumberModuleService{
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getModuleSetupDataForSN(params) {
        return this.angularDataService.getModuleSetupDataForSN(params);
            .pipe(map(response => response.body));
    }

    saveOrUpdateSerialNumberModule(params) {
        return this.angularDataService.saveOrUpdateSerialNumberModule(params);
            .pipe(map(response => response.body));
    }

}