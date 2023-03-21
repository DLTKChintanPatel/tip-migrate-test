'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GetCommodityCodesRequestDTO } from "src/sm_client/app/common/dataservice/dto/getCommodityCodesRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class AmCommodityQueryService {
    dataService: AngularDataService;

    constructor(dataService: AngularDataService) {
        this.dataService = dataService;
    }

    getCommodityListForCommToCommonRel(request: GetCommodityCodesRequestDTO) {
        return this.dataService.getCommodityList(request).pipe(
            map(result => result) // result does not have the property "body"
        );
    }
    getCommodityCodeMRUList() {
        return this.dataService.getMRUList("commodityCodeMRU");
    }
}
