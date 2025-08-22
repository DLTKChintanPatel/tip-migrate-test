// LINT_TAG DB918A01764AF641BFF56B20AA03E337BAECA4B4ECC7C300512CD8B0ABBE2D4B
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ProcessCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/processCodeListRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class ProcessCodeQueryService {
    angularDataService: AngularDataService;
    constructor (angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getProcessCodeList(params: ProcessCodeListRequestDTO) {
        return this.angularDataService.getProcessCodeList(params).pipe(
            map(response => response.body));
    }
}