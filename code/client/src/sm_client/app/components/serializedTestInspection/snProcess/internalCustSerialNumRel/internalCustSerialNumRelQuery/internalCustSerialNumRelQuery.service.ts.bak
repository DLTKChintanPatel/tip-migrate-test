
'use strict';

import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { Injectable } from "@angular/core";
import {InternalCustSerialNumRelQueryRequestDTO} from "src/sm_client/app/common/dataservice/dto/internalCustSerialNumRelQueryRequestDTO.model";
import {map} from "rxjs/operators";
@Injectable({
    providedIn: 'root',
})
export class InternalCustSerialNumRelQueryService {
    constructor ( public angularDataService: AngularDataService) {}

    getInternalCustSerialNumRelQueryResultList(params: InternalCustSerialNumRelQueryRequestDTO) {
        return this.angularDataService.getInternalCustSerialNumRelQueryResultList(params).pipe(
            map(response => response.body)
        );
    }
}

