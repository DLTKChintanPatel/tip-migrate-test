'use strict';
import {Injectable} from '@angular/core';
import {AngularDataService} from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {SupplierCommunicationSaveRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierCommunicationSaveRequestDTO.model";
import {SupplierCommunicationDuplicateCheckRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierCommunicationDuplicateCheckRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class SupplierCommAdminService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    deleteLetterSetup(params: SupplierCommunicationSaveRequestDTO) {
        return this.angularDataService.deleteLetterSetup(params).pipe(
            map(response => response.body)
        );
    }

    saveLetterSetup(params: SupplierCommunicationSaveRequestDTO) {
        return this.angularDataService.saveLetterSetup(params).pipe(
            map(response => response.body)
        );
    }

    checkForDuplicateLetterType(params: SupplierCommunicationDuplicateCheckRequestDTO) {
        return this.angularDataService.checkForDuplicateLetterType(params).pipe(
            map(response => response.body)
        );
    }

}
