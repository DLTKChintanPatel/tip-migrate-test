// LINT_TAG C4F794830C13C01EE2A176F7C9C2D6EC6A02B66CF420B30FF8EF009A582C83A0
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ChTypeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/chTypeListRequestDTO.model";
import { ChTypeSaveUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/chTypeSaveUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class ChTypeService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getChTypeHistory(params: ChTypeListRequestDTO) {
        return this.angularDataService.getChTypeHistory(params)
            .pipe(map(response => response.body));
    }

    saveUpdateChType(params: ChTypeSaveUpdateRequestDTO) {
        return this.angularDataService.saveUpdateChType(params)
            .pipe(map(response => response.body));
    }

    deleteChType(params: ChTypeSaveUpdateRequestDTO) {
        return this.angularDataService.deleteChType(params)
            .pipe(map(response => response.body));
    }
}
