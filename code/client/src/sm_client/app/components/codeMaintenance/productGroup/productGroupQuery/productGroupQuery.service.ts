'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ProductGroupListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/productGroupListReqeustDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class PoductGroupQueryService {

    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getProductGroupList(params: ProductGroupListRequestDTO) {
        return this.angularDataService.getProductGroupList(params).pipe(
            map(response => response.body)
        )
    }

}
