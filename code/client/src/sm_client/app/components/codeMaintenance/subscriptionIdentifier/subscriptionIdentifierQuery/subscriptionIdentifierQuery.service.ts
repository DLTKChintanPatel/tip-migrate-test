'use strict';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SubscriptionIdentifierListRequestDTO } from "src/sm_client/app/common/dataservice/dto/subscriptionIdentifierListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})  
export class SubscriptionIdentifierQueryService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getSubscriptionIdentifierList(params: SubscriptionIdentifierListRequestDTO) {
        return this.angularDataService.getSubscriptionIdentsForCodeMaintenance(params).pipe(
          map(response => response.body)
        );
    }
}