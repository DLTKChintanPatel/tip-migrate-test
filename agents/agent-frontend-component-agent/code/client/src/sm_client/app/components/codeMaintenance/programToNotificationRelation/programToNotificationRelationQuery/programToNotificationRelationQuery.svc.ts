// LINT_TAG E434640E78BD4A63CE4B49554FCBDCE37943478EB2C4CA59B3D659251A6E5003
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