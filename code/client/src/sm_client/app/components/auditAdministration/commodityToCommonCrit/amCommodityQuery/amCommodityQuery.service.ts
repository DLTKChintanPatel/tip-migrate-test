'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { GetCommodityCodesRequestDTO } from "src/sm_client/app/common/dataservice/dto/getCommodityCodesRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class AmCommodityQueryService {
    angularDataService: AngularDataService;
    dataService: DataService;

    constructor(dataService: DataService, angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
        this.dataService = dataService;
    }

    getCommodityListForCommToCommonRel(request: GetCommodityCodesRequestDTO) {
        return this.angularDataService.getCommodityList(request);
    }
    getCommodityCodeMRUList() {
        return this.dataService.getMRUList("commodityCodeMRU");
    }
}
