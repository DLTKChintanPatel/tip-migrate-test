import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { FindFormPoListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormPoListRequestDTO.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { PartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/partNumberRequestDTO.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { SiCreateBeginRequestDTO } from "src/sm_client/app/common/dataservice/dto/siCreateBeginRequestDTO.model";
import { SiCreateRequestDTO } from "src/sm_client/app/common/dataservice/dto/siCreateRequestDTO.model";
import { SiIdentificationRequestDTO } from "src/sm_client/app/common/dataservice/dto/siIdentificationRequestDTO.model";
import { SiRecordsRequestDTO } from "src/sm_client/app/common/dataservice/dto/siRecordsRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";


@Injectable({
    providedIn: 'root'
})
export class SourceCreateService {
    constructor(private angularDataService: AngularDataService) {}

    getSIConfig(params: SiCreateBeginRequestDTO) {
        return this.angularDataService.getSIConfig(params).pipe(
            map(response => response.body)
        )
    }

    getSiPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getSiPwAdmin(params).pipe(
            map(response => response.body)
        )
    }

    getSupplierDefaultContacts(params: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(params).pipe(
            map(response => response.body)
        )
    }


    getSupplierName(params: SupplierNameRequestDTO) {
        return this.angularDataService.getSupplierName(params).pipe(
            map(response => response.body)
        )
    }



    getSIRecord(params: SiRecordsRequestDTO) {
        return this.angularDataService.getSIRecord(params).pipe(
            map(response => response.body)
        )
    }


    setSICreate(params: SiCreateRequestDTO) {
        return this.angularDataService.setSICreate(params).pipe(
            map(response => response.body)
        )
    }

    validatePO(params: PartNumberRequestDTO) {
        return this.angularDataService.validatePO(params).pipe(
            map(response => response.body)
        )
    }

    getSiIdentiData(params: SiIdentificationRequestDTO) {
        return this.angularDataService.getSiIdentiData(params).pipe(
            map(response => response.body)
        )
    }

    getPoNumberList(params: FindFormPoListRequestDTO) {
        return this.angularDataService.getPoNumberList(params);
    }


    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(
            map(response => response.body)
        )
    }




}