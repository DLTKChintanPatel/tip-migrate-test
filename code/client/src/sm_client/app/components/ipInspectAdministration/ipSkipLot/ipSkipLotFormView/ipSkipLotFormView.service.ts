import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { IpSkipLotAuditTrailRequestDTO } from "../../../../common/dataservice/dto/ipSkipLotAuditTrailRequestDTO.model";
import { ItemMasterRequestDTO } from "../../../../common/dataservice/dto/itemMasterRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class IpSkipLotFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getIpSkipLotAuditTrail(params: IpSkipLotAuditTrailRequestDTO) {
        return this.angularDataService.getIpSkipLotAuditTrail(params)
        .pipe(map(response => response.body));
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params)
        .pipe(map(response => response.body));
    }
}