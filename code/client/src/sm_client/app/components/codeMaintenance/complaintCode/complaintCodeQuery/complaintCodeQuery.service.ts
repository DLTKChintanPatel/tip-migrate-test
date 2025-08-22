'use strict';

import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {ComplaintCodeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/complaintCodeListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class ComplaintCodeQueryService {
    angularDataService: AngularDataService;
    
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getComplaintCodeList(params: ComplaintCodeListRequestDTO) {
        return this.angularDataService.getComplaintCodeList(params).pipe(
            map(response => response.body)
        );
    }
}