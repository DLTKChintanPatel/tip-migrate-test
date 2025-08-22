// LINT_TAG 9D2184592F6EAC004CECE44B75E81498D6EB36F4D1106DB1280FE9C0F4ADC4FA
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