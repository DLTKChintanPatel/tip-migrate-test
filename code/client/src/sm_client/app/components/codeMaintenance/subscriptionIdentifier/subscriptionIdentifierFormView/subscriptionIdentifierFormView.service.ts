'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { SubscriptionIdentifierUpdateRequestDTO } from "../../../../common/dataservice/dto/subscriptionIdentifierUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})  
export class SubscriptionIdentifierFormViewService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateRecord(params: SubscriptionIdentifierUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateSubscriptionIdentForCodeMaintenance(params).pipe(
          map(response => response.body)
        );
    }
}