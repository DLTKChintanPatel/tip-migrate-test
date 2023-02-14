// LINT_TAG C15E1AD885B1193A75DFB5BBAA3F514F03BAA47B2BD055F0D6622047BE18DF68
'use strict';

import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CustomerTypeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/customerTypeListRequestDTO.model";
import { CustomerTypeListResponseDTO } from "src/sm_client/app/common/dataservice/dto/customerTypeListResponseDTO.model";
import { EventLocationListRequestDTO } from "src/sm_client/app/common/dataservice/dto/eventLocationListRequestDTO.model";
import { EventLocationListResponseDTO } from "src/sm_client/app/common/dataservice/dto/eventLocationListResponseDTO.model";
import { SourceCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/sourceCodeListRequestDTO.model";
import { SourceCodeListResponseDTO } from "src/sm_client/app/common/dataservice/dto/sourceCodeListResponseDTO.model";

@Injectable({
    providedIn: 'root',
})
export class ChDefaultsService {
    constructor(private angularDataService: AngularDataService) {

    }

    getSourceCodeList(params: SourceCodeListRequestDTO): Observable<SourceCodeListResponseDTO> {
        return this.angularDataService.getSourceCodeList(params)
            .pipe(map(response => response.body));
    }

    getChCustomerTypeList(params: CustomerTypeListRequestDTO): Observable<CustomerTypeListResponseDTO> {
        return this.angularDataService.getChCustomerTypeList(params)
            .pipe(map(response => response.body));
    }

    getEventLocationListForCodeMaintenance(params: EventLocationListRequestDTO): Observable<EventLocationListResponseDTO> {
        return this.angularDataService.getEventLocationListForCodeMaintenance(params)
            .pipe(map(response => response.body));
    }
}
