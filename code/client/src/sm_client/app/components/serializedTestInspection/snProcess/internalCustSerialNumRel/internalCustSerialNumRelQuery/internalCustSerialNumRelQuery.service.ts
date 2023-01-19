// LINT_TAG EF72513701075143E6CC08BB6ECAD67C54131011CE0C7E0BF3C36B8C7B641BC3
'use strict';

import { AngularDataService } from "../../../../../common/dataservice/angularDataService.service";
import { Injectable } from "@angular/core";
import {InternalCustSerialNumRelQueryRequestDTO} from "../../../../../common/dataservice/dto/internalCustSerialNumRelQueryRequestDTO.model";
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

