// LINT_TAG ADBEDA2D041B4DCE0FBDD9C08B1382D8821514C1E7577080417794E2B872702
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { CustomerTypeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customerTypeUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class CustomerTypeService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    updateSaveCustomerType(params: CustomerTypeUpdateRequestDTO) {
        return this.angularDataService.updateSaveCustomerType(params).pipe(
            map(response => response.body)
        );
    }
}