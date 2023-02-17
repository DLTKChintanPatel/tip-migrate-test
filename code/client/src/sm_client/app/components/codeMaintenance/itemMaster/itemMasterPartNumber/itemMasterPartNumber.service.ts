'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "../../../../common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {TipGridColumn} from "../../../tipBasicComponents/grid/grid.types";
import {ItemMasterRequestDTO} from "../../../../common/dataservice/dto/itemMasterRequestDTO.model";
import {CustomerMasterSavePartNumberRelRequestDTO} from "../../../../common/dataservice/dto/customerMasterSavePartNumberRelRequestDTO.model";
import {CustomerMasterDeletePartNumberRelRequestDTO} from "../../../../common/dataservice/dto/customerMasterDeletePartNumberRelRequestDTO.model";
import {SerialNumberRangeRequestDTO} from "../../../../common/dataservice/dto/serialNumberRangeRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class ItemMasterPartNumberService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    validatePartNum(params: ItemMasterRequestDTO) {
        return this.angularDataService.validatePartNum(params).pipe(
            map(response => response.body)
        );
    }
    // getCommodityCode(params: ItemMasterRequestDTO) {
    //     return this.angularDataService.getCommodityList(params).pipe(
    //         map(response => response.body)
    //     );
    // }
    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(
            map(response => response.body)
        );
    }
    updateRecordsToElementsRelation(params: ItemMasterRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(params).pipe(
            map(response => response.body)
        );
    }
    // saveImCustomElementData(params: ItemMasterRequestDTO) {
    //     return this.angularDataService.saveImCustomElementData(params).pipe(
    //         map(response => response.body)
    //     );
    // }
    // getSavedCustomElementDataForIm(params: ItemMasterRequestDTO) {
    //     return this.angularDataService.getSavedCustomElementDataForItemMaster(params).pipe(
    //         map(response => response.body)
    //     );
    // }
    // getAllCustomElements(params: ItemMasterRequestDTO) {
    //     return this.angularDataService.getAllCustomElements(params).pipe(
    //         map(response => response.body)
    //     );
    // }




}