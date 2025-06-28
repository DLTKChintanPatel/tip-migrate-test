'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {CustomerMasterInactivateCustomerRequestDTO} from "../../../common/dataservice/dto/customerMasterInactivateCustomerRequestDTO.model";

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