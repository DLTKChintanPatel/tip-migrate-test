'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiPartGroupQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riPartGroupQueryRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class RiPartGroupQueryService
{
    constructor(public angularDataService: AngularDataService) {
    }

    getPartGroupListForPartGroupToCommonRel(params: RiPartGroupQueryRequestDTO) {
        return this.angularDataService.listPartGroups(params).pipe(
            map(response => response.body)
        );
    }
}

