import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})

export class WarehouseQueryService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    // getWarehouseList(params) {
    //     return this.dataService.getWarehouseQueryResult(params).then(result => result.data);
    // }
}