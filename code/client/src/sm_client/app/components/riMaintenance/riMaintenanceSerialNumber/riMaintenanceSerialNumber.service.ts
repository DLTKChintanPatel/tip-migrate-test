// LINT_TAG EC019E5E27415C4EC1BACF9F59B9164EC73D529B62F75E55B483A16E11CA5275
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SerialNumberRangeRequestDTO } from "src/sm_client/app/common/dataservice/dto/serialNumberRangeRequestDTO.model";
import { ValidateSerialNumbersRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateSerialNumbersRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
 export class RiMaintenanceSerialNumberService {
    constructor(public angularDataService: AngularDataService) {
        
    }

    validateSerialNumbers(params: ValidateSerialNumbersRequestDTO){
        return this.angularDataService.validateSerialNumbers(params).pipe(map(response => response.body));
    }

    getSerialNumberRange(params: SerialNumberRangeRequestDTO){
        return this.angularDataService.getSerialNumberRange(params).pipe(map(response => response.body));
    }
    getSerialGridColumns(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [ {
            "alignment":    'center',
            "dataField":    'beginningSn',
            "caption":      lang["SERIAL_NUMBER"],
            "allowEditing": false
        } ];
        return columns;
    }

}

