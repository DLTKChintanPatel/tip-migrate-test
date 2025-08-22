'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GetPartGroupForAMRequestDTO } from 'src/sm_client/app/common/dataservice/dto/GetPartGroupForAMRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class PartGroupToCommonQueryService{
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    findPartGroupList (params:GetPartGroupForAMRequestDTO ) {
        return this.angularDataService.findPartGroupList(params);
    }
}
