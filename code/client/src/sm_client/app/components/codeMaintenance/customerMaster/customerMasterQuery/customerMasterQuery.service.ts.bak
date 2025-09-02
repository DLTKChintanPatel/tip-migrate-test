'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {CustomerMasterQueryRequestDTO} from "src/sm_client/app/common/dataservice/dto/customerMasterQueryRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class CustomerMasterQueryService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getCustomerMasterQueryResult(params: CustomerMasterQueryRequestDTO) {
        return this.angularDataService.getCustomerMasterQueryResult(params).pipe(
            map(response => response.body)
        );
    }

}