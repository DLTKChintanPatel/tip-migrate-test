// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { BusinessUnitOnlyRequestDTO } from '../../../../../common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { MemoRequestDTO } from '../../../../../common/dataservice/dto/memoRequestDTO.model';
import { pwAdminRequestDTO } from '../../../../../common/dataservice/dto/pwAdminRequestDTO.model';
import { RISetupVersionRequestDTO } from '../../../../../common/dataservice/dto/rISetupVersionRequestDTO.model';


@Injectable({
    providedIn: 'root',
})
  
export class AutomaticSamplingService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
}

