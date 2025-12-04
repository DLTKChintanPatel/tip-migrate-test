'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {CustomerMasterInactivateCustomerRequestDTO} from "src/sm_client/app/common/dataservice/dto/customerMasterInactivateCustomerRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class CustomerMasterService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    inactivateOrActiveCustomer(params: CustomerMasterInactivateCustomerRequestDTO) {
        return this.angularDataService.inactivateOrActiveCustomer(params).pipe(
            map(response => response.body)
        );
    }

}