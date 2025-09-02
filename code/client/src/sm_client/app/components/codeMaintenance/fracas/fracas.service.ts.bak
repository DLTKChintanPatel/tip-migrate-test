'use strict';

import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {Injectable} from "@angular/core";
import {map} from "rxjs/operators";
import {FracasIdentifierRequestDTO} from "src/sm_client/app/common/dataservice/dto/fracasIdentifierRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class FracasService {
    angularDataService: AngularDataService;
    constructor ( angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateFracasIdentifier(params: FracasIdentifierRequestDTO) {
        return this.angularDataService.saveUpdateFracasIdentifier(params).pipe(
            map(response => response.body)
        );
    }
}