'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {ItemMasterHoldRequestDTO} from "src/sm_client/app/common/dataservice/dto/itemMasterHoldRequestDTO.model";
import {
    CreateOrUpdateItemMasterHoldRequestDTO
} from "src/sm_client/app/common/dataservice/dto/createOrUpdateItemMasterHoldRequestDTO.model";
import {MemoRequestDTO} from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";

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
        return this.angularDataService.getMemoText(params);
            .pipe(map(response => response.body));
    }

}
