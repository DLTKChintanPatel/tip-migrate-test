// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { BusinessUnitOnlyRequestDTO } from '../../../../common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { MemoRequestDTO } from '../../../../common/dataservice/dto/memoRequestDTO.model';
import { pwAdminRequestDTO } from '../../../../common/dataservice/dto/pwAdminRequestDTO.model';
import { RISetupVersionRequestDTO } from '../../../../common/dataservice/dto/rISetupVersionRequestDTO.model';


@Injectable({
  providedIn: 'root',
})

export class CodeusageService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
  }
}

