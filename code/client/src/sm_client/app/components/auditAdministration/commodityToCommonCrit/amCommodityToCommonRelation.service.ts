import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})
export class AmCommodityToCommonRelationService{
    dataService: AngularDataService;

    constructor(dataService: AngularDataService) {
        this.dataService = dataService;
    }

    getUserData(){
        return this.dataService.getUser().getUserData();
    }
}