import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseSupplierRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseSupplierRequestDTO.model";
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";
import { SiteDetailsCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/siteDetailsCreateOrUpdateRequestDTO.model";
import { SiteDetailsRequestDTO } from "src/sm_client/app/common/dataservice/dto/siteDetailsRequestDTO.model";

@Injectable({
    providedIn: "root"
})
export class SmAddressService {
    constructor ( private angularDataService: AngularDataService) {

    }

    saveSmAddress(params: SiteDetailsCreateOrUpdateRequestDTO) {
        return this.angularDataService.saveSmAddress(params).pipe(map(result => result.body));
    }

    getSiteDetails(params: SiteDetailsRequestDTO) {
        return this.angularDataService.getSiteDetails(params).pipe(map(result => result.body));
    }

    getSiteDetailsList(params: BaseSupplierRequestDTO) {
        return this.angularDataService.getSiteDetailsList(params).pipe(map(result => result.body));
    }

    validateInternalContact(params: NcBaseDTO) {
        return this.angularDataService.validateAssignToData(params);
    }
}