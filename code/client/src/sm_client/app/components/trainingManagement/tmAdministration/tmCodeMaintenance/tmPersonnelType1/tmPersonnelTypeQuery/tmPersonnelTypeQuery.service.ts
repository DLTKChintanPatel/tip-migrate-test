// LINT_TAG 330B8B3D48FFAAB8D9B041E95F9B1EFAF1B28B229BAB23B789D46A9BC7F57C72
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { PersonnelTypeListRequestDTO } from '../../../../../../common/dataservice/dto/personnelTypeListRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class TmPersonnelTypeQueryService {

    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getPersonnelTypeList(params: PersonnelTypeListRequestDTO) {
        return this.angularDataService.getPersonnelTypeList(params).pipe(
            map(response => response.body)
        )
    }


}
