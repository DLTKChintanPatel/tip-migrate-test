import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GtCategoryRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtCategoryRequestDTO.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class GtMasterIdentificationService {
    constructor(private angularDataService: AngularDataService) {}

    getMemo(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
            map(res => res.body)
        );
    }

    listAssetCategory(params: GtCategoryRequestDTO) {
        return this.angularDataService.listAssetCategory(params).pipe(
            map(res => res.body)
        );
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(
            map(res => res.body)
        );
    }
 }