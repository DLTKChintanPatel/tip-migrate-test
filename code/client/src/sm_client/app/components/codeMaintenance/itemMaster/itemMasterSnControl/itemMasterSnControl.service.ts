'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {ValidatePartNumberRequestDTO} from "src/sm_client/app/common/dataservice/dto/validatePartNumberRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class ItemMasterSnControlService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    validatePartNum(params: ValidatePartNumberRequestDTO) {
        return this.angularDataService.validatePartNum(params).pipe(
            map(response => response.body)
        );
    }

}
