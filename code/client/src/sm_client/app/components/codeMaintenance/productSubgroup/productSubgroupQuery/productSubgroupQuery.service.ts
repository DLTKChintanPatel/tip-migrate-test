'use strict';

import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {Injectable} from "@angular/core";
import {ProductSubgroupListRequestDTO} from "src/sm_client/app/common/dataservice/dto/productSubgroupListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class ProductSubgroupQueryService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getProductSubgroupList(params: ProductSubgroupListRequestDTO) {
        return this.angularDataService.getProductSubgroupList(params).pipe(
            map(response => response.body));
    }
}
