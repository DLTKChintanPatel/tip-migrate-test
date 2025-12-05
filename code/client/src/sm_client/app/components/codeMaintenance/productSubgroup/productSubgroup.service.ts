'use strict';

import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {Injectable} from "@angular/core";
import {ProductSubgroupUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/productSubgroupUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class ProductSubgroupService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveUpdateProductSubgroup(params: ProductSubgroupUpdateRequestDTO) {
        return this.angularDataService.saveUpdateProductSubgroup(params).pipe(
            map(response => response.body));
    }
}
