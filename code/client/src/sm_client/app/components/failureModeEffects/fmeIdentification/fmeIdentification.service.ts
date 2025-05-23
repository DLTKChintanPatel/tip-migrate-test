import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { PartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/partNumberRequestDTO.model";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class FmeIdentificationService {
    constructor(private angularDataService: AngularDataService) {}

    getSupplierName(params: SupplierNameRequestDTO) {
        return this.angularDataService.getSupplierName(params).pipe(
            map(res => res.body)
        );
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(
            map(res => res.body)
        );
    }

    validatePO(params: PartNumberRequestDTO) {
        return this.angularDataService.validatePO(params).pipe(
            map(res => res.body)
        );
    }
}