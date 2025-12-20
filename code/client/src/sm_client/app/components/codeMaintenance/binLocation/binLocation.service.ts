'use strict';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { BinLocationUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/binLocationUpdateRequestDTO.model";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
  })
export class BinLocationService {

    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService
    }

    deleteOrReactivateBinLocation(params: BinLocationUpdateRequestDTO) {
        return this.angularDataService.saveUpdateBinLocation(params).pipe(
            map(response => response.body)
        )
    } 
    
}

