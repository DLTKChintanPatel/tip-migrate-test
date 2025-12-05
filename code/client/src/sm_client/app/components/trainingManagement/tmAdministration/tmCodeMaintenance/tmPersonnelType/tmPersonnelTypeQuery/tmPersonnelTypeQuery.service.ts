'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { PersonnelTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/personnelTypeListRequestDTO.model';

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
