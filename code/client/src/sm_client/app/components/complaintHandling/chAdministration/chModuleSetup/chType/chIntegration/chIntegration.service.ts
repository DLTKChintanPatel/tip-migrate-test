// LINT_TAG 863545ADD1E957BFC4B41240C781565E39DCD1B35F8D8D3315C76E3CE120F58A
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NcTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class ChIntegrationService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getNcTypeListForChildrenAndParentBU(params: NcTypeRequestDTO) {
        return this.angularDataService.getNcTypeListForChildrenAndParentBU(params)
            .pipe(map(response => response.body));
    }

    getNcTypeList(params: NcTypeRequestDTO) {
        return this.angularDataService.getNcTypeList(params)
            .pipe(map(response => response.body));
    }

}
