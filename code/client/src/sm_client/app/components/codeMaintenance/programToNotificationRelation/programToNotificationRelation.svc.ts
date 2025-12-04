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