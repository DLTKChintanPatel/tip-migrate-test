import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class ChangeManagementModuleService{
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getModuleSetupDataForCM(params) {
        return this.angularDataService.getModuleSetupDataForCM(params);
            .pipe(map(response => response.body));
    }

    saveOrUpdateChangeManagementModule(params) {
        return this.angularDataService.saveOrUpdateChangeManagementModule(params);
            .pipe(map(response => response.body));
    }
}