// LINT_TAG C8E087813FD6DBBA7A78B237BCDB4C0B6A4B4C756CEC098D07C2115908C44874
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root' 
  })
export class TraceableConfigurationService {
    constructor ( public angularDataService: AngularDataService ){}

    tcUlCompletionValidation ( params ) {
        return this.angularDataService.tcUlCompletionValidation(params).pipe(map(response => response.body));
    }

    getTcShelfLifeUpdateData(params) {
        return this.angularDataService.getTcShelfLifeUpdateData(params).pipe(map(response => response.body));
    }

    getLatestInventoryShelfLifeData(params) {
        return this.angularDataService.getLatestInventoryShelfLifeData(params).pipe(map(response => response.body));
    }

    updateInventoryFromTC(params) {
       return this.angularDataService.updateInventoryFromTC(params).pipe(map(response => response.body));
    }

    getTcmInventoryListByInventories(params) {
        return this.angularDataService.getTcmInventoryListByInventories(params).pipe(map(response => response.body));
    }

    getValidationResultForUpplorLevel (params ) {
        return this.angularDataService.getValidationResultForUpplorLevel(params).pipe(map(response => response.body));
    }

   
}

