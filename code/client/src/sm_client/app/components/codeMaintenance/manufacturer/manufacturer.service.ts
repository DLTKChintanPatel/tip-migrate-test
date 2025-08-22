// LINT_TAG A75CDDFE5AC8D31C64B2514C08E54CD87ECB0745AB2780B1A313FAF6D2AE6CC9
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { ManufacturerUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/manufacturerUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class ManufacturerService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateRecord(params: ManufacturerUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateManufacturer(params).pipe(
            map(response => response.body)
        );
    }
}
