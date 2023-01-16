// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import {Injectable} from '@angular/core';
import {AngularDataService} from '../../../common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {SaveImSetupRequestDTO} from "../../../common/dataservice/dto/saveImSetupRequestDTO.model";
import {BaseRequestDTO} from "../../../common/dataservice/dto/baseRequestDTO.model";
import {TcmExcludedLocationCodeRequestDTO} from "../../../common/dataservice/dto/tcmExcludedLocationCodeRequestDTO.model";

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

    getExcludedLocationCodeList(params: TcmExcludedLocationCodeRequestDTO) {
        return this.angularDataService.getExcludedLocationCodeList(params).pipe(
            map(response => response.body)
        );
    }

}
