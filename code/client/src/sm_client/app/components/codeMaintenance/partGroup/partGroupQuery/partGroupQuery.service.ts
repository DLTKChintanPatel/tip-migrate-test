// LINT_TAG C65618AAFBD179FF6FE1CFDE59C7CC502E2BC5A711404CA4577423C9CFE6BB60
'use strict';

import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { Injectable } from '@angular/core';
import { PartGroupListRequestDTO } from '../../../../common/dataservice/dto/partGroupListRequestDTO.model';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
})

export class PartGroupQueryService {
    angularDataService: AngularDataService;
    constructor (angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    listPartGroups( params: PartGroupListRequestDTO ) {
        return this.angularDataService.listPartGroups(params).pipe(
            map(response => response.body)
        );
    }
}
