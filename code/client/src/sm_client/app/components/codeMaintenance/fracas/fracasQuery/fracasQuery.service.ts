'use strict';

import {AngularDataService} from "../../../../common/dataservice/angularDataService.service";
import {Injectable} from "@angular/core";
import {FracasIdentifierListRequestDTO} from "../../../../common/dataservice/dto/fracasIdentifierListRequestDTO.model";
import {map} from "rxjs/operators";

@Injectable({
    providedIn: 'root',
})

export class FracasQueryService {
    angularDataService: AngularDataService;
    constructor ( angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getFracasIdentifierList(params: FracasIdentifierListRequestDTO) {
        return this.angularDataService.getgFracasIdentifierList(params).pipe(
            map(response => response.body)
        );
    }
}