'use strict';
import {Injectable} from '@angular/core';
import {AngularDataService} from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {SaveImSetupRequestDTO} from "src/sm_client/app/common/dataservice/dto/saveImSetupRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class ImSetupService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveImSetup(params: SaveImSetupRequestDTO) {
        return this.angularDataService.saveImSetup(params).pipe(
            map(response => response.body)
        );
    }

}
