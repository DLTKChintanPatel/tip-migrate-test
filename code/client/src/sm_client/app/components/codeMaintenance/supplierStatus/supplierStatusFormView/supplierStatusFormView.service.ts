// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {InterfaceProfileRequestDTO} from "src/sm_client/app/common/dataservice/dto/interfaceProfileRequestDTO.model";
import {map} from "rxjs/operators";
import {SupplierStatusCodeUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierStatusCodeUpdateRequestDTO.model";
import {SupplierStatusCreateRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierStatusCreateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
  
export class SupplierStatusFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getIntegratedInterfaceInformation(params: InterfaceProfileRequestDTO) {
        return this.angularDataService.getInterFaceProfile(params)
            .pipe(map(response => response.body));
    }

    updateSupplierStatus(params: SupplierStatusCodeUpdateRequestDTO) {
        return this.angularDataService.updateSupplierStatus(params)
            .pipe(map(response => response.body));
    }

    createSupplierStatus(params: SupplierStatusCreateRequestDTO) {
        return this.angularDataService.createSupplierStatus(params)
            .pipe(map(response => response.body));
    }
}

