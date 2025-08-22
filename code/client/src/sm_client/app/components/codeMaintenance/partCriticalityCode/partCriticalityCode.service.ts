// LINT_TAG 452DF1E9263828E5E9E35DD382E4034C470D133F6DE580B01BEE69053EE1FD4B
'use strict';

import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { PartCriticalityUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partCriticalityUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class PartCriticalityCodeService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdatePartCriticality(params: PartCriticalityUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdatePartCriticality(params).pipe(
            map(response => response.body));
    }
}