import { Injectable } from "@angular/core";
import { map } from 'rxjs/operators';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})
export class DocumentManagementModuleService{
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getModuleSetupDataForDM(params) {
        return this.angularDataService.getModuleSetupDataForDM(params);
            .pipe(map(response => response.body));
    }

    saveOrUpdateDocumentManagementModule(params) {
        return this.angularDataService.saveOrUpdateDocumentManagementModule(params);
            .pipe(map(response => response.body));
    }
}