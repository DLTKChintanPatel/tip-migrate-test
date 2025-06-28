'use strict';
import {Injectable} from '@angular/core';
import {AngularDataService} from '../../../../../common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {SpcSetupSaveRequestDTO} from "../../../../../common/dataservice/dto/spcSetupSaveRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class SpcParametersService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveSpcSetup(params: SpcSetupSaveRequestDTO) {
        return this.angularDataService.saveSpcSetup(params).pipe(
            map(response => response.body)
        );
    }

}
