'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ProgramCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programCodeListRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class ProgramToNotificationRelationQueryService {
    constructor(private angularDataService: AngularDataService) { }

    getProgramCodeList(params: ProgramCodeListRequestDTO) {
      return this.angularDataService.getProgramCodeList(params).pipe(map(response => response.body));
    }
}