// LINT_TAG E7110602EAC7C9BB6E3DC3911DEB27C6B75324631D4E4D16F974C8A84944786B
'use strict';

import {AngularDataService} from "../../../../common/dataservice/angularDataService.service";
import {PartCriticalityUpdateRequestDTO} from "../../../../common/dataservice/dto/partCriticalityUpdateRequestDTO.model";
import {map} from "rxjs/operators";
import {Injectable} from "@angular/core";
import {ProductSubgroupListRequestDTO} from "../../../../common/dataservice/dto/productSubgroupListRequestDTO.model";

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
