'use strict';

import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NcTypeListResponseDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeListResponseDTO.model";
import { NcTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class ChIntegrationService {
    constructor(public angularDataService: AngularDataService) {

    }

    getNcTypeListForChildrenAndParentBU(params: NcTypeRequestDTO): Observable<NcTypeListResponseDTO> {
        return this.angularDataService.getNcTypeListForChildrenAndParentBU(params);
            .pipe(map(response => response.body));
    }

    getNcTypeList(params: NcTypeRequestDTO): Observable<NcTypeListResponseDTO> {
        return this.angularDataService.getNcTypeList(params);
            .pipe(map(response => response.body));
    }

}
