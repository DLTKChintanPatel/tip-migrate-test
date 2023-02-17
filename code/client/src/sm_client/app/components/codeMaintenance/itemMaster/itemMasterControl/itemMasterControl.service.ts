// LINT_TAG 9D2184592F6EAC004CECE44B75E81498D6EB36F4D1106DB1280FE9C0F4ADC4FA
'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "../../../../common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {CustomerMasterSaveGeneralRequestDTO} from "../../../../common/dataservice/dto/customerMasterSaveGeneralRequestDTO.model";
import {ItemMasterHoldRequestDTO} from "../../../../common/dataservice/dto/itemMasterHoldRequestDTO.model";
import {CreateOrUpdateItemMasterHoldRequestDTO} from "../../../../common/dataservice/dto/createOrUpdateItemMasterHoldRequestDTO.model";
import {MemoRequestDTO} from "../../../../common/dataservice/dto/memoRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class ItemMasterControlService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getItemMasterHoldList(params: ItemMasterHoldRequestDTO) {
        return this.angularDataService.getItemMasterHoldList(params).pipe(
            map(response => response.body)
        );
    }
    getItemMasterAuditTrail(params: ItemMasterHoldRequestDTO) {
        return this.angularDataService.getItemMasterAuditTrail(params).pipe(
            map(response => response.body)
        );
    }
    saveOrUpdateItemMasterHold(params: CreateOrUpdateItemMasterHoldRequestDTO) {
        return this.angularDataService.saveOrUpdateItemMasterHold(params).pipe(
            map(response => response.body)
        );
    }
    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params)
            .pipe(map(response => response.body));
    }

}