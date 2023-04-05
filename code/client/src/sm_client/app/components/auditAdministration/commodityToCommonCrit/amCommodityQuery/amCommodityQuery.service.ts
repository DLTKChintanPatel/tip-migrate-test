'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GetCommodityCodesRequestDTO } from "src/sm_client/app/common/dataservice/dto/getCommodityCodesRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class AmCommodityQueryService {
    angularDataService: AngularDataService;
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService, angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
        this.angularDataService = angularDataService;
    }

    getCommodityListForCommToCommonRel(request: GetCommodityCodesRequestDTO) {
        return this.angularDataService.getCommodityList(request);
    }
    getCommodityCodeMRUList() {
        return this.angularDataService.getMRUList("commodityCodeMRU");
    }
}
