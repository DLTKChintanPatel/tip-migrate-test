'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from "rxjs/operators";
import { PreventionControlUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/preventionControlUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class PreventionControlFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdatePreventionControl(params: PreventionControlUpdateRequestDTO) {
        return this.angularDataService.saveUpdatePreventionControl(params).pipe(
            map(response => response.body));
    }

}

