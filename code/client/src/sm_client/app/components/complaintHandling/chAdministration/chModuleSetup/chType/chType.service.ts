// LINT_TAG C4F794830C13C01EE2A176F7C9C2D6EC6A02B66CF420B30FF8EF009A582C83A0
'use strict';

import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseDTO } from "src/sm_client/app/common/dataservice/dto/baseDTO.model";
import { ChTypeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/chTypeListRequestDTO.model";
import { ChTypeListResponseDTO } from "src/sm_client/app/common/dataservice/dto/chTypeListResponseDTO.model";
import { ChTypeSaveUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/chTypeSaveUpdateRequestDTO.model";
import { ChTypeSaveUpdateResponseDTO } from "src/sm_client/app/common/dataservice/dto/chTypeSaveUpdateResponseDTO.model";

@Injectable({
    providedIn: 'root',
})

export class ChTypeService {
    constructor(public angularDataService: AngularDataService) {
    }

    getChTypeHistory(params: ChTypeListRequestDTO): Observable<ChTypeListResponseDTO> {
        return this.angularDataService.getChTypeHistory(params)
            .pipe(map(response => response.body));
    }

    saveUpdateChType(params: ChTypeSaveUpdateRequestDTO): Observable<ChTypeSaveUpdateResponseDTO> {
        return this.angularDataService.saveUpdateChType(params)
            .pipe(map(response => response.body));
    }

    deleteChType(params: ChTypeSaveUpdateRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.deleteChType(params)
            .pipe(map(response => response.body));
    }
}
