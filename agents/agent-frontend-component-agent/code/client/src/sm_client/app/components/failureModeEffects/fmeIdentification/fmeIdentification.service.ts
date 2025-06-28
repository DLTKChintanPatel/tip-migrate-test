import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { Observable } from "rxjs";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { PartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/partNumberRequestDTO.model";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { SupplierNameResponseDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameResponseDTO.model";
import { ItemMasterResponseDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterResponseDTO.model";
import { PartNumberResponseDTO } from "src/sm_client/app/common/dataservice/dto/partNumberResponseDTO.model";

@Injectable({
    providedIn: 'root'
})
export class FmeIdentificationService {
    constructor(private angularDataService: AngularDataService) {}

    getSupplierName(params: SupplierNameRequestDTO) : Observable<SupplierNameResponseDTO> {
        return this.angularDataService.getSupplierName(params).pipe(
            map(res => res.body)
        );
    }

    getItemMaster(params: ItemMasterRequestDTO) : Observable<ItemMasterResponseDTO> {
        return this.angularDataService.getItemMaster(params).pipe(
            map(res => res.body)
        );
    }

    validatePO(params: PartNumberRequestDTO) : Observable<PartNumberResponseDTO> {
        return this.angularDataService.validatePO(params).pipe(
            map(res => res.body)
        );
    }
}