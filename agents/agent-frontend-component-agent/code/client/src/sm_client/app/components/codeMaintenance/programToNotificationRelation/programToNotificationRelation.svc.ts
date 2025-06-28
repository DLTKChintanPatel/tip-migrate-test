// LINT_TAG 54C0B63548299BAC37D2210C64A19FCAC6660FFF999BFE52358C6FB38B7D7E06
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GtProgramToLoginRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtProgramToLoginRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class ProgramToNotificationRelationService {
    constructor (private angularDataService: AngularDataService) { }

    getProgramToLoginRelList(params: GtProgramToLoginRequestDTO) {
        return this.angularDataService.getProgramToLoginRelList(params).pipe(map(response => response.body));
      }
}