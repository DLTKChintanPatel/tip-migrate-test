'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { CustomerTypeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customerTypeUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class CustomerTypeFormViewService {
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
