import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { Observable } from "rxjs";
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import { ItemMasterRequestDTO } from "../../../common/dataservice/dto/itemMasterRequestDTO.model";
import { PartNumberRequestDTO } from "../../../common/dataservice/dto/partNumberRequestDTO.model";
import { SupplierNameRequestDTO } from "../../../common/dataservice/dto/supplierNameRequestDTO.model";
import { SupplierNameResponseDTO } from "../../../common/dataservice/dto/supplierNameResponseDTO.model";
import { ItemMasterResponseDTO } from "../../../common/dataservice/dto/itemMasterResponseDTO.model";
import { PartNumberResponseDTO } from "../../../common/dataservice/dto/partNumberResponseDTO.model";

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