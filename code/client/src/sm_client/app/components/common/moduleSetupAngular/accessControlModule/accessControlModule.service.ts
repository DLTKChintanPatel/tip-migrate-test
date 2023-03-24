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

    /*
    this.dataService.getModuleSetupData(params).subscribe(result => {
        let data = result.data;
        if (data) {
            data.acPwadmin.alwApprScheduleRecPurge = data.acPwadmin.alwApprScheduleRecPurge == 'T' ? true : false;
            self.accessControl = data.acPwadmin;
        }
    });
    */

    getModuleSetupData(params) {
        return this.angularDataService.getModuleSetupDataForAC(params)
            .pipe(map(response => response.body));
    }

    /*
    this.dataService.saveOrUpdateAccessControlModule(params).subscribe(result => {
            let data = result["data"];
            if (data && data.acPwadmin) {
                //angular.element('#accessControlModule').modal('hide');
                showModal("#accessControlModule");
            }
        });
    */
    saveOrUpdateAccessControlModule(params) {
        return this.angularDataService.saveOrUpdateAccessControlModule(params)
            .pipe(map(response => response.body));
    }



}