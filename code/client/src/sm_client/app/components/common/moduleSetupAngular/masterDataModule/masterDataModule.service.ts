import { Injectable } from "@angular/core";
import { map } from 'rxjs/operators';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})

export class MasterDataModuleService{
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getModuleSetupDataForMD(params) {
        return this.angularDataService.getModuleSetupDataForMD(params)
            .pipe(map(response => response.body));
    }

    saveOrUpdatemasterDataModule(params) {
        return this.angularDataService.saveOrUpdatemasterDataModule(params)
            .pipe(map(response => response.body));
    }

}