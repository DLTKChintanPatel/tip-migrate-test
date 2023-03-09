'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "../../../../common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {ItemMasterRequestDTO} from "../../../../common/dataservice/dto/itemMasterRequestDTO.model";
import {
    GetItemMasterUiConfigRequestDTO
} from "../../../../common/dataservice/dto/getItemMasterUiConfigRequestDTO.model";
import {MemoRequestDTO} from "../../../../common/dataservice/dto/memoRequestDTO.model";
import {CustomDataSaveRequestDTO} from "../../../../common/dataservice/dto/customDataSaveRequestDTO.model";
import {
    EnableCustomDataCaptureRequestDTO
} from "../../../../common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import {GetIntervalControlRequestDTO} from "../../../../common/dataservice/dto/getIntervalControlRequestDTO.model";
import {CustomElementGetRequestDTO} from "../../../../common/dataservice/dto/customElementGetRequestDTO.model";
import {CustomDataGetRequestDTO} from "../../../../common/dataservice/dto/customDataGetRequestDTO.model";
import {ValidatePartNumberRequestDTO} from "../../../../common/dataservice/dto/validatePartNumberRequestDTO.model";
import {
    SaveUpdateIntervalControlRequestDTO
} from "../../../../common/dataservice/dto/saveUpdateIntervalControlRequestDTO.model";
import {GetCommodityCodesRequestDTO} from "../../../../common/dataservice/dto/getCommodityCodesRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class ItemMasterPartNumberService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    validatePartNum(params: ValidatePartNumberRequestDTO) {
        return this.angularDataService.validatePartNum(params).pipe(
            map(response => response.body)
        );
    }

    getCommodityCode(params: GetCommodityCodesRequestDTO) {
        return this.angularDataService.getCommodityList(params);
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(
            map(response => response.body)
        );
    }

    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(params).pipe(
            map(response => response.body)
        );
    }

    saveImCustomElementData(params: CustomDataSaveRequestDTO) {
        return this.angularDataService.saveImCustomElementData(params).pipe(
            map(response => response.body)
        );
    }

    getSavedCustomElementDataForIm(params: CustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForItemMaster(params).pipe(
            map(response => response.body)
        );
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(
            map(response => response.body)
        );
    }

    getItemMasterUiConfig(params: GetItemMasterUiConfigRequestDTO) {
        return this.angularDataService.getItemMasterUiConfig(params).pipe(
            map(response => response.body)
        );
    }

    saveUpdateIntervalControl(params: SaveUpdateIntervalControlRequestDTO) {
        return this.angularDataService.saveUpdateIntervalControl(params).pipe(
            map(response => response.body)
        );
    }

    getIntervalControl(params: GetIntervalControlRequestDTO) {
        return this.angularDataService.getIntervalControl(params).pipe(
            map(response => response.body)
        );
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemoText(request).pipe(map(result => result.body));
    }

    getCurrentDBTime() {
        return this.angularDataService.getCurrentDBTime();
    }


}
