'use strict';

import { Injectable } from "@angular/core";
import { map } from 'rxjs/operators';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SubscriptionIdentifierUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/subscriptionIdentifierUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})  
export class SubscriptionIdentifierService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    deleteOrReactivateSubscriptionIdentifierRecord(params: SubscriptionIdentifierUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateSubscriptionIdentForCodeMaintenance(params).pipe(
          map(response => response.body)
        );
    }
}
