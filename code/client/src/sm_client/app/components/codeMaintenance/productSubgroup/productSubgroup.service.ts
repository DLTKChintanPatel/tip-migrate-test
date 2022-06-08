// LINT_TAG 28160D1B2B750877CF7EFA06E3770D8DD7A75E935A2E559BA1C78660604DFD30
'use strict';

import {AngularDataService} from "../../../common/dataservice/angularDataService.service";
import {PartCriticalityUpdateRequestDTO} from "../../../common/dataservice/dto/partCriticalityUpdateRequestDTO.model";
import {map} from "rxjs/operators";
import {Injectable} from "@angular/core";
import {ProductSubgroupUpdateRequestDTO} from "../../../common/dataservice/dto/productSubgroupUpdateRequestDTO.model";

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
