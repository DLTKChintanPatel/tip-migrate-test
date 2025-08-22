// LINT_TAG AC74C191A7C282E9747F87E2C652AEAD5AFC13A7A726B56966EBEB8AE197310B
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CustomerTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customerTypeListRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class CustomerTypeQueryService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getCustomerTypeList(params: CustomerTypeListRequestDTO) {
        return this.angularDataService.getChCustomerTypeList(params).pipe(
            map(response => response.body))
    }
}