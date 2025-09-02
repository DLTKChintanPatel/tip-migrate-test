import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { IpSkipLotSaveUpdateRequestResponseDTO } from "src/sm_client/app/common/dataservice/dto/ipSkipLotSaveUpdateRequestResponseDTO.model";

@Injectable({
    providedIn: 'root',
})

export class IpSkipLotService {
    angularDataService: AngularDataService;

    constructor( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateIpSkipLot(params: IpSkipLotSaveUpdateRequestResponseDTO) {
        return this.angularDataService.saveOrUpdateIpSkipLot(params);
            .pipe(map(response => response.body));
    }

    getIpGlobalSetupParam(params: BaseRequestDTO) {
        return this.angularDataService.getIpGlobalSetupParam(params);
            .pipe(map(response => response.body));
    }
}
