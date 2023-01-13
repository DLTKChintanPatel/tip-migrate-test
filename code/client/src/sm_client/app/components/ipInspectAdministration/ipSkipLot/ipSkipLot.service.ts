import { Injectable, ViewChild } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

import DataService from "src/sm_client/app/common/dataservice/dataService";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { IpSkipLotSaveUpdateRequestResponseDTO } from "src/sm_client/app/common/dataservice/dto/ipSkipLotSaveUpdateRequestResponseDTO.model";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class IpSkipLotService {
    angularDataService: AngularDataService;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateIpSkipLot(params: IpSkipLotSaveUpdateRequestResponseDTO) {
        return this.angularDataService.saveOrUpdateIpSkipLot(params)
            .pipe(map(response => response.body));
    }

    getIpGlobalSetupParam(request: BaseRequestDTO) {
        return this.angularDataService.getIpGlobalSetupParam(request)
            .pipe(map(response => response.body));
    }
}
