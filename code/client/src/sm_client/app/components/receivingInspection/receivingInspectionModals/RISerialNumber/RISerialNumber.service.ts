// LINT_TAG 1CEABA0BFB8B2018161C120E5A495D143DED19F4870EB03B0BF75460F337D90F
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { ValidateSerialNumbersRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateSerialNumbersRequestDTO.model";
import { SerialNumberRangeRequestDTO } from "src/sm_client/app/common/dataservice/dto/serialNumberRangeRequestDTO.model";
@Injectable({
    providedIn: 'root',
})
export class RISerialNumberService {
    constructor(public angularDataService: AngularDataService) {}
    
    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(map(response => response.body));
    }
    
    validateSerialNumbers(params: ValidateSerialNumbersRequestDTO) {
        return this.angularDataService.validateSerialNumbers(params).pipe(map(response => response.body));
    }
    
    getSerialNumberRange(params: SerialNumberRangeRequestDTO) {
        return this.angularDataService.getSerialNumberRange(params).pipe(map(response => response.body));
    }

    getSerialGridColumns(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [{
            "alignment": 'center',
            "dataField": 'beginningSn',
            "caption": lang["SERIAL_NUMBER"],
            "allowEditing": false
        }];
        return columns;
    }

}

