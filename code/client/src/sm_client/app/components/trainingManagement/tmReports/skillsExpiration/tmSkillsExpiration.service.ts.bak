'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class TmSkillsExpirationService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
    getTmPwadmin(params: BaseRequestDTO) {
        return this.angularDataService.getTmPwadmin(params).pipe(
          map(response => response.body)
        );
      }
}

