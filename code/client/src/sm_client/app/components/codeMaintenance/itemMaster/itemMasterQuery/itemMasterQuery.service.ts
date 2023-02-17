'use strict';

import {Injectable} from "@angular/core";
import {AngularDataService} from "../../../../common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {TipGridColumn} from "../../../tipBasicComponents/grid/grid.types";
import {CustomerMasterDeleteContactRequestDTO} from "../../../../common/dataservice/dto/customerMasterDeleteContactRequestDTO.model";
import {CustomerMasterSaveContactRequestDTO} from "../../../../common/dataservice/dto/customerMasterSaveContactRequestDTO.model";
import {CustomerSiteContactRequestDTO} from "../../../../common/dataservice/dto/customerSiteContactRequestDTO.model";
import {GetItemMasterQueryRequestDTO} from "../../../../common/dataservice/dto/getItemMasterQueryRequestDTO.model";
import {GetItemMasterUiConfigRequestDTO} from "../../../../common/dataservice/dto/getItemMasterUiConfigRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class ItemMasterQueryService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getItemMasterList(params: GetItemMasterQueryRequestDTO) {
        return this.angularDataService.getItemMasterList(params).pipe(
            map(response => response.body)
        );
    }
    getItemMasterUiConfig(params: GetItemMasterUiConfigRequestDTO) {
        return this.angularDataService.getItemMasterUiConfig(params).pipe(
            map(response => response.body)
        );
    }


}