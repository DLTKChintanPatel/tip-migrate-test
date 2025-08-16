// LINT_TAG ADA400358CBA1C757BE73A23D142A567980D1A3D2A622C8B6FB1E71DC1565412
'use strict';

import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { BaseDTO } from "../../../../common/dataservice/dto/baseDTO.model";
import { ItemMasterRequestDTO } from "../../../../common/dataservice/dto/itemMasterRequestDTO.model";
import { ManufacturerRequestDTO } from "../../../../common/dataservice/dto/manufacturerRequestDTO.model";
import { RICriteriaRequestDTO } from "../../../../common/dataservice/dto/rICriteriaRequestDTO.model";
import { RiFaiRequestDTO } from "../../../../common/dataservice/dto/riFaiRequestDTO.model";
import { RIIdentificationRequestDTO } from "../../../../common/dataservice/dto/rIIdentificationRequestDTO.model";
import { RiMasterRequestDTO } from "../../../../common/dataservice/dto/riMasterRequestDTO.model";
import { SaveRiSubTierAssociationRequestDTO } from "../../../../common/dataservice/dto/saveRiSubTierAssociationRequestDTO.model";
import { SupplierListRequestDTO } from "../../../../common/dataservice/dto/supplierListRequestDTO.model";
import { SupplierNameRequestDTO } from "../../../../common/dataservice/dto/supplierNameRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class RIInitiationService {
   
    constructor(public angularDataService: AngularDataService) {}

    getRiMaster(params: RiMasterRequestDTO) {
        return this.angularDataService.getRiMaster(params).pipe(map(response => response.body));
    }

    saveRiSubTierAssociation(params: SaveRiSubTierAssociationRequestDTO) {
       return this.angularDataService.saveRiSubTierAssociation(params).pipe(map(response => response.body));
    }

    getRIIdent(params: RIIdentificationRequestDTO) {
        return this.angularDataService.getRIIdent(params).pipe(map(response => response.body));
    }

    queryRiFai(params: RiFaiRequestDTO) {
        return this.angularDataService.queryRiFai(params).pipe(map(response => response.body));
    }

    riRecordsinRange(params: RiFaiRequestDTO) {
        return this.angularDataService.riRecordsinRange(params).pipe(map(response => response.body));
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(map(response => response.body));
    }

    getManufacturer(params: ManufacturerRequestDTO, hideLoadPanel: boolean) {
        return this.angularDataService.getManufacturer(params, hideLoadPanel).pipe(map(response => response.body));
    }

    getSupplierName(params: SupplierNameRequestDTO) {
        return this.angularDataService.getSupplierName(params).pipe(map(response => response.body));
    }

    getSupplierSubtiersList(params: SupplierListRequestDTO) {
        return this.angularDataService.getSupplierSubtiersList(params).pipe(map(response => response.body));
    }

    validateInitialization(params: RICriteriaRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.validateRiInitialization(params).pipe(map(response => response.body));
    }
}
