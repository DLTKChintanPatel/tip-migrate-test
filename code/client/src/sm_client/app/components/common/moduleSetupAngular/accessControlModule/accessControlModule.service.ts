import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
})

export class AccessControlModuleService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    

    getModuleSetupData(params) {
        return this.angularDataService.getModuleSetupDataForAC(params)
            .pipe(map(response => response.body));
    }

    
    saveOrUpdateAccessControlModule(params) {
        return this.angularDataService.saveOrUpdateAccessControlModule(params)
            .pipe(map(response => response.body));
    }



}