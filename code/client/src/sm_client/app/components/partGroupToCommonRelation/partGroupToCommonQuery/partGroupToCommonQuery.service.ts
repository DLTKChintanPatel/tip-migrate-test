'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { GetPartGroupForAMRequestDTO } from '../../../common/dataservice/dto/GetPartGroupForAMRequestDTO.model';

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
