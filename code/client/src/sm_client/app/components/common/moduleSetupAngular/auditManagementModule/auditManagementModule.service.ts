import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class AuditManagementModuleService{
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getModuleSetupDataForAM(params) {
        return this.angularDataService.getModuleSetupDataForAM(params);
            .pipe(map(response => response.body));
    }

    saveOrUpdateAuditManagementModule(params) {
        return this.angularDataService.saveOrUpdateAuditManagementModule(params);
            .pipe(map(response => response.body));
    }
}