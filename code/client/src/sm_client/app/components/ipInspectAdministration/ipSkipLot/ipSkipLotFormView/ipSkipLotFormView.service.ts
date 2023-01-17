import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { IpSkipLotAuditTrailRequestDTO } from "src/sm_client/app/common/dataservice/dto/ipSkipLotAuditTrailRequestDTO.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class IpSkipLotFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getIpSkipLotAuditTrail(request: IpSkipLotAuditTrailRequestDTO) {
        return this.angularDataService.getIpSkipLotAuditTrail(request)
        .pipe(map(response => response.body));
    }

    getItemMaster(request: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(request)
        .pipe(map(response => response.body));
    }
}