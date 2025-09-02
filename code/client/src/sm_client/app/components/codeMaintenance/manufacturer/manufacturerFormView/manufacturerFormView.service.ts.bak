'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { ManufacturerUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/manufacturerUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class ManufacturerFormViewService {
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
