// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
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
