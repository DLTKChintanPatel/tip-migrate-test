'use strict';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { ProductGroupUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/productGroupUpdateRequestDTO.model";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
  })
export class ProductGroupService {

    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService
    }

    deleteOrReactivateProductGroup(params: ProductGroupUpdateRequestDTO) {
        return this.angularDataService.saveUpdateProductGroup(params).pipe(
            map(response => response.body)
        )
    }

}

