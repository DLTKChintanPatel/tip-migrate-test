'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {CustomerMasterSaveGeneralRequestDTO} from "src/sm_client/app/common/dataservice/dto/customerMasterSaveGeneralRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class CustomerMasterGeneralService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateGeneralCustomerData(params: CustomerMasterSaveGeneralRequestDTO) {
        return this.angularDataService.saveUpdateGeneralCustomerData(params).pipe(
            map(response => response.body)
        );
    }

}