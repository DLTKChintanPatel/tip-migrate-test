import { Injectable } from "@angular/core";
import { map } from 'rxjs/operators';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})
export class ComplaintHandlingModuleService{
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getModuleSetupDataForCH(params) {
        return this.angularDataService.getModuleSetupDataForCH(params);
            .pipe(map(response => response.body));
    }

    saveOrUpdateComplaintHandlingModule(params) {
        return this.angularDataService.saveOrUpdateComplaintHandlingModule(params);
            .pipe(map(response => response.body));
    }
}