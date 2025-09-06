'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { FactoryCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryCodeUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class FactoryCodeService {
    angularDataService: AngularDataService
    constructor (angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateFactoryCode(params: FactoryCodeUpdateRequestDTO) {
        return this.angularDataService.saveUpdateFactoryCode(params).pipe(
            map(response => response.body)
        );
    }
}