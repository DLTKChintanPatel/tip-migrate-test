'use strict';

import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {CustomerMasterSaveAddressRequestDTO} from "src/sm_client/app/common/dataservice/dto/customerMasterSaveAddressRequestDTO.model";
import {CustomerMasterDeleteAddressRequestDTO} from "src/sm_client/app/common/dataservice/dto/customerMasterDeleteAddressRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class CustomerMasterAddressService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateCustomerAddress(params: CustomerMasterSaveAddressRequestDTO) {
        return this.angularDataService.saveUpdateCustomerAddress(params).pipe(
            map(response => response.body)
        );
    }

    deleteCustomerAddress(params: CustomerMasterDeleteAddressRequestDTO) {
        return this.angularDataService.deleteCustomerAddress(params).pipe(
            map(response => response.body)
        );
    }

}