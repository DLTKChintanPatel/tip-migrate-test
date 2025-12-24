'use strict';

import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {ComplaintCodeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/complaintCodeListRequestDTO.model";
import {map} from "rxjs/operators";

@Injectable({
    providedIn: 'root',
})

export class ComplaintCodeService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveUpdateComplaintCode(params: ComplaintCodeListRequestDTO) {
        return this.angularDataService.saveUpdateComplaintCode(params).pipe(
            map(response => response.body)
        );
    }
}