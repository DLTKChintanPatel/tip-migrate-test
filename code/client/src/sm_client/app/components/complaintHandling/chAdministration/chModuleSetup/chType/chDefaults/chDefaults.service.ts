// LINT_TAG C15E1AD885B1193A75DFB5BBAA3F514F03BAA47B2BD055F0D6622047BE18DF68
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CustomerTypeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/customerTypeListRequestDTO.model";
import { EventLocationListRequestDTO } from "src/sm_client/app/common/dataservice/dto/eventLocationListRequestDTO.model";
import { SourceCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/sourceCodeListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class ChDefaultsService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getSourceCodeList(params: SourceCodeListRequestDTO) {
        return this.angularDataService.getSourceCodeList(params)
            .pipe(map(response => response.body));
    }

    getChCustomerTypeList(params: CustomerTypeListRequestDTO) {
        return this.angularDataService.getChCustomerTypeList(params)
            .pipe(map(response => response.body));
    }

    getEventLocationListForCodeMaintenance(params: EventLocationListRequestDTO) {
        return this.angularDataService.getEventLocationListForCodeMaintenance(params)
            .pipe(map(response => response.body));
    }
}
